<?php

namespace Database\Seeders;

use App\Models\ViolationType;
use Illuminate\Database\Seeder;

class FinalViolationSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            'Dress Code Violation',
            'Late Attendance',
            'Disruptive Behaviour', // UK spelling as requested
            'Disruptive Behavior',  // US spelling fallback
            'Academic Dishonesty',
            'Improper Conduct',
            'Property Damage',
            'Unauthorized Access',
            'Theft',
            'Physical Assault',
            'Bullying',
            'Other'
        ];

        foreach ($types as $name) {
            // Determine category
            $category = 'Minor';
            if (in_array($name, ['Academic Dishonesty', 'Property Damage', 'Theft', 'Physical Assault', 'Bullying'])) {
                $category = 'Grave'; // or Major, based on severity
            } elseif (in_array($name, ['Improper Conduct', 'Unauthorized Access'])) {
                $category = 'Major';
            }

            ViolationType::firstOrCreate(
                ['name' => $name],
                [
                    'description' => $name,
                    'category' => $category,
                    'first_offense_penalty' => 'Verbal Warning',
                    'second_offense_penalty' => 'Written Warning',
                    'third_offense_penalty' => 'Community Service',
                ]
            );
        }
    }
}
