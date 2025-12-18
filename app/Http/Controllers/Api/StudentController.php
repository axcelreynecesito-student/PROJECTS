<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Get all students.
     */
    public function index(): JsonResponse
    {
        $students = Student::with('college')->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $students,
        ]);
    }

    /**
     * Get student by student number.
     */
    public function show(string $student_number): JsonResponse
    {
        // Trim whitespace and try case-insensitive search as fallback
        $student_number = trim($student_number);
        
        $student = Student::with('college')
            ->where('student_number', $student_number)
            ->first();

        // If not found with exact match, try case-insensitive
        if (!$student) {
            $student = Student::with('college')
                ->whereRaw('LOWER(student_number) = ?', [strtolower($student_number)])
                ->first();
        }

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => "Student with ID '{$student_number}' not found in the database.",
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'student_number' => $student->student_number,
                'full_name' => $student->first_name . ' ' . $student->last_name,
                'college' => $student->college->name ?? 'N/A',
                'program' => $student->college->name ?? 'N/A',
                'year_level' => $student->year_level,
                'status' => 'Regular', // You can add an actual status field later
            ],
        ]);
    }
}
