<?php

namespace App\Console\Commands;

use App\Models\College;
use App\Models\Student;
use Illuminate\Console\Command;

class CreateTestStudent extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'student:create-test {student_number}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a test student with specified student number';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $studentNumber = $this->argument('student_number');
        
        // Check if student already exists
        if (Student::where('student_number', $studentNumber)->exists()) {
            $this->error("Student with ID {$studentNumber} already exists!");
            return Command::FAILURE;
        }

        // Get first college
        $college = College::first();
        
        if (!$college) {
            $this->error("No colleges found! Please run seeders first.");
            return Command::FAILURE;
        }

        // Create student
        $student = Student::create([
            'student_number' => $studentNumber,
            'first_name' => 'Test',
            'last_name' => 'Student',
            'email' => str_replace('-', '', $studentNumber) . '@csu.edu.ph',
            'college_id' => $college->id,
            'year_level' => '2nd Year',
        ]);

        $this->info("✓ Test student created successfully!");
        $this->info("  Student ID: {$student->student_number}");
        $this->info("  Name: {$student->first_name} {$student->last_name}");
        $this->info("  College: {$college->name}");
        
        return Command::SUCCESS;
    }
}
