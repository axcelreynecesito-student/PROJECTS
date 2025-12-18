<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Sanction;
use App\Models\Ticket;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SanctionController extends Controller
{
    /**
     * Get all sanctions.
     */
    public function index(): JsonResponse
    {
        $sanctions = Sanction::with(['ticket.student', 'ticket.violationType'])
            ->latest()
            ->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $sanctions,
        ]);
    }

    /**
     * Create a sanction for a ticket.
     */
    public function store(Request $request, string $id): JsonResponse
    {
        $ticket = Ticket::findOrFail($id);

        $request->validate([
            'type' => 'required|in:Community Service,Suspension,Counseling',
            'required_hours' => 'nullable|integer|min:1',
            'start_date' => 'required|date',
            'deadline_date' => 'required|date|after:start_date',
        ]);

        // Check if ticket already has a sanction
        if ($ticket->sanction) {
            return response()->json([
                'success' => false,
                'message' => 'Ticket already has a sanction',
            ], 400);
        }

        $sanction = Sanction::create([
            'ticket_id' => $ticket->id,
            'type' => $request->type,
            'required_hours' => $request->type === 'Community Service' ? $request->required_hours : null,
            'hours_completed' => 0,
            'start_date' => $request->start_date,
            'deadline_date' => $request->deadline_date,
            'status' => 'Ongoing',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Sanction created successfully',
            'data' => $sanction,
        ], 201);
    }
}
