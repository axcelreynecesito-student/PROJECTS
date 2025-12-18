<?php

namespace Database\Seeders;

use App\Models\Violation;
use App\Models\Student;
use App\Models\User;
use App\Models\ViolationType;
use Illuminate\Database\Seeder;

class ViolationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get required relationships (should already exist from previous seeders)
        $students = Student::all();
        $users = User::where('role', 'guard')->get();
        $violationTypes = ViolationType::all();

        // Ensure we have enough records
        if ($students->isEmpty() || $users->isEmpty() || $violationTypes->isEmpty()) {
            throw new \Exception('Please seed Students, Users (guards), and ViolationTypes first.');
        }

        // Create exactly 10 Violations
        for ($i = 0; $i < 10; $i++) {
            Violation::factory()->create([
                'student_id' => $students->random()->id,
                'violation_type_id' => $violationTypes->random()->id,
                'user_id' => $users->random()->id,
            ]);
        }
    }
}

