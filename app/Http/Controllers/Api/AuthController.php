<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    /**
     * Authenticate user and return token with session sync.
     * 
     * @param Request $request
     * @return JsonResponse
     */
    public function login(Request $request): JsonResponse
    {
        try {
            // 1. Validate Request
            $validated = $request->validate([
                'email' => 'required|email',
                'password' => 'required|string',
            ]);

            // 2. Find User
            $user = User::where('email', $validated['email'])->first();

            // 3. Verify Credentials
            if (!$user || !Hash::check($validated['password'], $user->password)) {
                return response()->json([
                    'message' => 'Invalid credentials provided.',
                    'error' => 'Authentication Failed'
                ], 401);
            }

            // 4. Generate Token (Sanctum)
            $token = $user->createToken('auth_token')->plainTextToken;

            // 5. Sync Login Data (Idempotent DB Sync)
            DB::transaction(function () use ($user, $request) {
                $timestamp = now();
                $ip = $request->ip();
                $userAgent = $request->header('User-Agent');

                // Update User Record (Touch timestamp)
                DB::table('users')
                    ->where('id', $user->id)
                    ->update(['updated_at' => $timestamp]);

                // Sync to user_sessions (Ensure idempotency: One active session row per user)
                // Assuming 'user_sessions' table exists as per requirements
                DB::table('user_sessions')->updateOrInsert(
                    ['user_id' => $user->id], // Unique Constraint Key
                    [
                        'email' => $user->email,
                        'role' => $user->role,
                        'login_timestamp' => $timestamp,
                        'ip_address' => $ip,
                        'user_agent' => $userAgent,
                        'updated_at' => $timestamp
                    ]
                );
            });

            // 6. Return Success Response
            return response()->json([
                'token' => $token,
                'user' => [
                    'id' => $user->id,
                    'email' => $user->email,
                    'role' => $user->role,
                ]
            ], 200);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            // Log the error securely (do not expose stack trace in response)
            Log::error('Login Sync Error: ' . $e->getMessage());

            return response()->json([
                'message' => 'An internal error occurred during authentication.',
                'error' => 'Internal Server Error'
            ], 500);
        }
    }

    /**
     * Register a new user.
     * 
     * @param Request $request
     * @return JsonResponse
     */
    public function register(Request $request): JsonResponse
    {
        try {
            // 1. Validate Request
            $validated = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => [
                    'required',
                    'string',
                    'email',
                    'max:255',
                    'unique:users',
                    function ($attribute, $value, $fail) {
                        if (!str_ends_with($value, '@csu.edu.ph')) {
                            $fail('The '.$attribute.' must be a valid CSU email address (@csu.edu.ph).');
                        }
                    },
                ],
                'password' => 'required|string|min:8',
                'role' => 'required|in:staff,guard,admin',
                // 'college' is accepted but not stored in users table (schema limitation)
            ]);

            // 2. Create User
            // Combining first_name and last_name since users table has 'name' column
            $user = User::create([
                'name' => $validated['first_name'] . ' ' . $validated['last_name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'role' => $validated['role'],
                'is_active' => true,
            ]);

            // 3. Return Success Response (No auto-login)
            return response()->json([
                'success' => true,
                'message' => 'Account created successfully. Please sign in.',
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role
                ]
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            Log::error('Registration Error: ' . $e->getMessage());
            return response()->json([
                'message' => 'Registration failed.',
                'error' => 'Internal Server Error'
            ], 500);
        }
    }
}
