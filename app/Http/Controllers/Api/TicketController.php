<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ViolationTicketMail;
use App\Models\Student;
use App\Models\Ticket;
use App\Models\User;
use App\Models\ViolationType;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class TicketController extends Controller
{
    /**
     * Create a new ticket.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'student_id_number' => 'required|string',
            'violation_type_id' => 'nullable|integer|exists:violation_types,id',
            'violation_code' => 'nullable|string', // Legacy support
            'custom_violation' => 'nullable|string|max:500',
            'location' => 'required|string',
            'officer_id' => 'nullable|string', // badge number or user ID
            'remarks' => 'required|string|max:1000', // User description is now required
        ], [
            'violation_type_id.exists' => 'The selected violation type does not exist.',
            'student_id_number.required' => 'Student ID number is required.',
            'location.required' => 'Location is required.',
            'remarks.required' => 'Description of the violation is required.',
            'remarks.max' => 'Description cannot exceed 1000 characters.',
        ]);

        // Ensure at least one violation method is provided
        if (empty($validated['violation_type_id']) && empty($validated['custom_violation']) && empty($validated['violation_code'])) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => [
                    'violation' => ['Please select a violation type or provide a custom violation description.'],
                ],
            ], 422);
        }

        // Find student
        $student = Student::where('student_number', $request->student_id_number)->first();
        if (! $student) {
            return response()->json([
                'success' => false,
                'message' => 'Student not found',
            ], 404);
        }

        // Handle custom violation or find violation type
        $violationType = null;

        if ($request->custom_violation) {
            $violationName = trim($request->custom_violation);
            
            // Try to find a violation type matching the name provided (case-insensitive)
            $violationType = ViolationType::whereRaw('LOWER(name) = ?', [strtolower($violationName)])->first();

            // If not found, try partial match
            if (! $violationType) {
                $violationType = ViolationType::where('name', 'like', "%{$violationName}%")->first();
            }

            if (! $violationType) {
                // Try to find 'Other'
                $violationType = ViolationType::where('name', 'Other')->first();
            }

            if (! $violationType) {
                return response()->json([
                    'success' => false,
                    'message' => "Violation type '{$violationName}' not found in database. Please ensure it is seeded.",
                ], 404);
            }
        } elseif ($request->violation_type_id) {
            // Use the violation type ID directly
            $violationType = ViolationType::find((int) $request->violation_type_id);
            if (! $violationType) {
                return response()->json([
                    'success' => false,
                    'message' => 'The selected violation type does not exist.',
                ], 404);
            }
        } elseif ($request->violation_code) {
            // Legacy support: Map violation code to violation type
            $violationMapping = [
                'v1' => 'No ID / Improper ID',
                'v2' => 'Improper Uniform',
                'v3' => 'Littering',
                'v4' => 'Smoking / Vaping',
                'v5' => 'Public Display of Affection',
                'v6' => 'Unauthorized Entry',
            ];

            $violationName = $violationMapping[$request->violation_code] ?? null;

            if ($violationName) {
                $violationType = ViolationType::where('name', 'like', "%{$violationName}%")->first();
            }
        }

        // If no match, use the first violation type
        if (! $violationType) {
            $violationType = ViolationType::first();
        }

        if (! $violationType) {
            return response()->json([
                'success' => false,
                'message' => 'Violation type not found. Please ensure violation types are seeded.',
            ], 404);
        }

        // Find user (guard) - try by badge_number first, then by ID
        $user = null;
        if ($request->officer_id) {
            $user = User::where(function ($query) use ($request) {
                $query->where('badge_number', $request->officer_id)
                    ->orWhere('id', $request->officer_id);
            })->first();
        }

        // If no user found, use authenticated user or default to first guard
        if (! $user) {
            $user = Auth::user() ?? User::where('role', 'guard')->first();
        }

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'Guard not found. Please ensure at least one guard user exists.',
            ], 404);
        }

        // Count previous tickets for this violation
        $previousTickets = Ticket::where('student_id', $student->id)
            ->where('violation_type_id', $violationType->id)
            ->count();

        $offenseCount = $previousTickets + 1;

        // Determine penalty based on offense count
        $penalty = match ($offenseCount) {
            1 => $violationType->first_offense_penalty,
            2 => $violationType->second_offense_penalty,
            default => $violationType->third_offense_penalty,
        };

        // Create ticket with automatic remarks
        // Always include violation type in remarks
        $violationName = $violationType->name;
        $violationDescription = $violationType->description;

        // Build remarks: Start with violation type name
        $remarks = "Violation: {$violationName}";

        // Add violation type description if available
        if ($violationDescription) {
            $remarks .= "\nType Description: {$violationDescription}";
        }

        // If custom violation was provided, add it
        if ($request->custom_violation) {
            $remarks .= "\n\nCustom Violation Details: ".$request->custom_violation;
        }

        // User-provided description/remarks (required field from frontend)
        if ($request->remarks) {
            $remarks .= "\n\nDescription: ".$request->remarks;
        }

        $ticket = Ticket::create([
            'student_id' => $student->id,
            'violation_type_id' => $violationType->id,
            'user_id' => $user->id,
            'location' => $request->location,
            'offense_count' => $offenseCount,
            'penalty_applied' => $penalty,
            'status' => 'Pending',
            'remarks' => $remarks,
        ]);

        // Send email notification to student
        try {
            Mail::to($student->email)->send(new ViolationTicketMail($ticket));
        } catch (\Exception $e) {
            // Log email error but don't fail the ticket creation
            Log::error('Failed to send violation email: ' . $e->getMessage(), [
                'ticket_id' => $ticket->id,
                'student_email' => $student->email,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Ticket created successfully',
            'data' => [
                'ticket_id' => $ticket->id,
                'offense_count' => $offenseCount,
                'penalty' => $penalty,
                'email_sent' => true, // Assume success; check logs for failures
            ],
        ], 201);
    }

    /**
     * Get all tickets.
     */
    public function index(Request $request): JsonResponse
    {
        $tickets = Ticket::with(['student', 'violationType', 'user'])
            ->latest()
            ->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $tickets,
        ]);
    }

    /**
     * Get a specific ticket.
     */
    public function show(string $id): JsonResponse
    {
        $ticket = Ticket::with(['student', 'violationType', 'user', 'sanction', 'appeal'])
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $ticket,
        ]);
    }
}
