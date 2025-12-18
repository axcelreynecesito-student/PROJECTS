<?php

namespace App\Console\Commands;

use App\Models\Student;
use Illuminate\Console\Command;

class ShowStudents extends Command
{
    protected $signature = 'students:show';
    protected $description = 'Show all students with their IDs and emails';

    public function handle(): int
    {
        $students = Student::with('college')->get();
        
        $this->info('Students:');
        $this->table(
            ['Student ID', 'Name', 'Email', 'College'],
            $students->map(fn($s) => [
                $s->student_number,
                $s->first_name . ' ' . $s->last_name,
                $s->email,
                $s->college->name ?? 'N/A',
            ])->toArray()
        );
        
        return Command::SUCCESS;
    }
}

