<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use App\Models\Student;
use App\Models\Violation;
use App\Models\Appeal;
use App\Models\College;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Get dashboard statistics.
     */
    public function stats(): JsonResponse
    {
        // 1. Total Students
        $totalStudents = Student::count();

        // 2. Active Violations (Count Unresolved Tickets)
        // Switch to Ticket model as it's the primary record for scanner/app
        $activeViolations = Ticket::where('status', '!=', 'Resolved')->count();
        $totalViolations = Ticket::count(); // This mirrors total tickets

        // 3. Issued Tickets
        $totalTickets = Ticket::count();

        // 4. Pending Appeals
        $pendingAppeals = Appeal::whereNull('osas_verdict')->count();

        // 5. Violations by Category
        // Join tickets with violation_types to get the category
        $violationsByCategory = Ticket::join('violation_types', 'tickets.violation_type_id', '=', 'violation_types.id')
            ->select('violation_types.category', DB::raw('count(*) as count'))
            ->groupBy('violation_types.category')
            ->get()
            ->pluck('count', 'category');

        $minorViolations = $violationsByCategory['Minor'] ?? 0;
        $majorViolations = $violationsByCategory['Major'] ?? 0;
        $graveViolations = $violationsByCategory['Grave'] ?? 0;

        // 6. College Overview (Top 5 by student count)
        $colleges = College::withCount('students')
            ->orderByDesc('students_count')
            ->limit(5)
            ->get();

        // 7. System Users
        $users = User::select('id', 'name', 'role', 'is_active', 'created_at')
            ->limit(10)
            ->get();

        // 8. Recent Violations (Use Tickets to ensure consistency with list)
        // We'll map this to look like violations in the frontend
        $recentViolations = Ticket::with(['student', 'violationType'])
            ->latest()
            ->limit(5)
            ->get();

        // 9. Recent Tickets
        $recentTickets = Ticket::with(['student', 'violationType'])
            ->latest()
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'stats' => [
                    'total_students' => $totalStudents,
                    'active_violations' => $activeViolations,
                    'issued_tickets' => $totalTickets,
                    'pending_appeals' => $pendingAppeals,
                ],
                'violations_by_category' => [
                    'minor' => $minorViolations,
                    'major' => $majorViolations,
                    'grave' => $graveViolations,
                    'total' => $totalViolations
                ],
                'colleges' => $colleges,
                'users' => $users,
                'recent_violations' => $recentViolations, // Sending tickets as violations
                'recent_tickets' => $recentTickets,
            ],
        ]);
    }
}
