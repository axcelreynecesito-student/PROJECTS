<?php

namespace Database\Seeders;

use App\Models\Ticket;
use App\Models\Student;
use App\Models\User;
use App\Models\ViolationType;
use Illuminate\Database\Seeder;

class TicketSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get required relationships (should already exist from previous seeders)
        $students = Student::all();
        $users = User::all();
        $violationTypes = ViolationType::all();

        // Ensure we have enough records
        if ($students->count() < 10 || $users->count() < 10 || $violationTypes->count() < 10) {
            throw new \Exception('Please seed Students, Users, and ViolationTypes first.');
        }

        // Create exactly 10 Tickets
        for ($i = 0; $i < 10; $i++) {
            Ticket::factory()->create([
                'student_id' => $students->random()->id,
                'violation_type_id' => $violationTypes->random()->id,
                'user_id' => $users->random()->id,
            ]);
        }
    }
}
