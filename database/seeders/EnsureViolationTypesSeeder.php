<?php

namespace Database\Seeders;

use App\Models\ViolationType;
use Illuminate\Database\Seeder;

class EnsureViolationTypesSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            'Dress Code Violation',
            'Late Attendance',
            'Disruptive Behavior',
            'Academic Dishonesty',
            'Improper Conduct',
            'Property Damage',
            'Unauthorized Access',
            'Other'
        ];

        foreach ($types as $name) {
            ViolationType::firstOrCreate(
                ['name' => $name],
                [
                    'description' => $name,
                    'category' => 'Minor', // Default, can be updated later
                    'first_offense_penalty' => 'Verbal Warning',
                    'second_offense_penalty' => 'Written Warning',
                    'third_offense_penalty' => 'Community Service',
                ]
            );
        }
    }
}
