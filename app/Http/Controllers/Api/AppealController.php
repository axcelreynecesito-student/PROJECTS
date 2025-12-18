<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appeal;
use App\Models\Ticket;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AppealController extends Controller
{
    /**
     * Get all appeals.
     */
    public function index(): JsonResponse
    {
        $appeals = Appeal::with(['ticket.student', 'ticket.violationType', 'reviewer'])
            ->latest()
            ->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $appeals,
        ]);
    }

    /**
     * Create an appeal for a ticket.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'ticket_id' => 'required|exists:tickets,id',
            'student_reason' => 'required|string',
            'evidence_file' => 'nullable|string',
        ]);

        $ticket = Ticket::findOrFail($request->ticket_id);

        // Check if ticket already has an appeal
        if ($ticket->appeal) {
            return response()->json([
                'success' => false,
                'message' => 'Ticket already has an appeal',
            ], 400);
        }

        // Update ticket status to Appealed
        $ticket->update(['status' => 'Appealed']);

        $appeal = Appeal::create([
            'ticket_id' => $ticket->id,
            'student_reason' => $request->student_reason,
            'evidence_file' => $request->evidence_file,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Appeal submitted successfully',
            'data' => $appeal,
        ], 201);
    }

    /**
     * Resolve an appeal.
     */
    public function resolve(Request $request, string $id): JsonResponse
    {
        $appeal = Appeal::with('ticket')->findOrFail($id);

        $request->validate([
            'osas_verdict' => 'required|in:Approved,Rejected',
        ]);

        $user = Auth::user();
        if (!$user || $user->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Only admins can resolve appeals',
            ], 403);
        }

        $appeal->update([
            'osas_verdict' => $request->osas_verdict,
            'reviewed_by' => $user->id,
            'reviewed_at' => now(),
        ]);

        // Update ticket status based on verdict
        if ($request->osas_verdict === 'Approved') {
            $appeal->ticket->update(['status' => 'Resolved']);
        } else {
            $appeal->ticket->update(['status' => 'Pending']);
        }

        return response()->json([
            'success' => true,
            'message' => 'Appeal resolved successfully',
            'data' => $appeal,
        ]);
    }
}
