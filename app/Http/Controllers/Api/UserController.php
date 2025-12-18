<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class UserController extends Controller
{
    /**
     * Get all users.
     */
    public function index(): JsonResponse
    {
        $users = User::select('id', 'name', 'email', 'role', 'badge_number', 'is_active', 'created_at')
            ->latest()
            ->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $users,
        ]);
    }
}
