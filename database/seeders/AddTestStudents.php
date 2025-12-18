<?php

namespace Database\Seeders;

use App\Models\Student;
use Illuminate\Database\Seeder;

class AddTestStudents extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Add AJ Mercado
        Student::create([
            'student_number' => '231-00469',
            'first_name' => 'AJ',
            'last_name' => 'Mercado',
            'email' => 'wlakoyros@gmail.com',
            'college_id' => 1,
            'year_level' => 3,
            'status' => 'Regular',
        ]);

        // Add Von Voyage
        Student::create([
            'student_number' => '241-00469',
            'first_name' => 'Von',
            'last_name' => 'Voyage',
            'email' => 'vonvoyagezeebye@gmail.com',
            'college_id' => 2,
            'year_level' => 2,
            'status' => 'Regular',
        ]);

        echo "✅ Successfully added 2 students:\n";
        echo "   1. AJ Mercado (231-00469) - wlakoyros@gmail.com\n";
        echo "   2. Von Voyage (241-00469) - vonvoyagezeebye@gmail.com\n";
    }
}
