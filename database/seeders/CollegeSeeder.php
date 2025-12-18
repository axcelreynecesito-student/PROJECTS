<?php

namespace Database\Seeders;

use App\Models\College;
use Illuminate\Database\Seeder;

class CollegeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create exactly 10 unique Colleges
        $collegeNames = [
            'College of Engineering',
            'College of Business Administration',
            'College of Arts and Sciences',
            'College of Education',
            'College of Nursing',
            'College of Information Technology',
            'College of Architecture',
            'College of Agriculture',
            'College of Law',
            'College of Medicine',
        ];

        foreach ($collegeNames as $name) {
            College::factory()->create(['name' => $name]);
        }
    }
}
