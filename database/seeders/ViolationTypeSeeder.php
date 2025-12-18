<?php

namespace Database\Seeders;

use App\Models\ViolationType;
use Illuminate\Database\Seeder;

class ViolationTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $violations = [
            // Minor Offenses
            [
                'name' => 'Dress Code Violation',
                'description' => 'Failure to wear proper uniform or ID',
                'category' => 'Minor',
                'first_offense_penalty' => 'Verbal Warning',
                'second_offense_penalty' => 'Written Warning',
                'third_offense_penalty' => 'Parental Conference',
            ],
            [
                'name' => 'Late Attendance',
                'description' => 'Habitual tardiness',
                'category' => 'Minor',
                'first_offense_penalty' => 'Verbal Warning',
                'second_offense_penalty' => 'Written Warning',
                'third_offense_penalty' => 'Community Service',
            ],
            // Major Offenses
            [
                'name' => 'Improper Conduct',
                'description' => 'Inappropriate behavior on campus',
                'category' => 'Major',
                'first_offense_penalty' => 'Written Warning',
                'second_offense_penalty' => 'Community Service',
                'third_offense_penalty' => 'Suspension (3 days)',
            ],
            [
                'name' => 'Unauthorized Access',
                'description' => 'Entering restricted areas',
                'category' => 'Major',
                'first_offense_penalty' => 'Written Reprimand',
                'second_offense_penalty' => 'Suspension (2 days)',
                'third_offense_penalty' => 'Suspension (5 days)',
            ],
            [
                'name' => 'Disruptive Behaviour',
                'description' => 'Causing disturbance or disorder',
                'category' => 'Major',
                'first_offense_penalty' => 'Written Warning',
                'second_offense_penalty' => 'Suspension (1 day)',
                'third_offense_penalty' => 'Suspension (3 days)',
            ],
            // Grave Offenses
            [
                'name' => 'Academic Dishonesty',
                'description' => 'Cheating, plagiarism, or forgery',
                'category' => 'Grave',
                'first_offense_penalty' => 'Failing Grade',
                'second_offense_penalty' => 'Suspension (1 semester)',
                'third_offense_penalty' => 'Expulsion',
            ],
            [
                'name' => 'Property Damage',
                'description' => 'Vandalism or destruction of school property',
                'category' => 'Grave',
                'first_offense_penalty' => 'Restitution + Suspension',
                'second_offense_penalty' => 'Expulsion Recommendation',
                'third_offense_penalty' => 'Expulsion',
            ],
            [
                'name' => 'Theft',
                'description' => 'Stealing school or personal property',
                'category' => 'Grave',
                'first_offense_penalty' => 'Suspension + Restitution',
                'second_offense_penalty' => 'Expulsion Recommendation',
                'third_offense_penalty' => 'Expulsion',
            ],
            [
                'name' => 'Physical Assault',
                'description' => 'Physical harm or fighting',
                'category' => 'Grave',
                'first_offense_penalty' => 'Suspension (15 days)',
                'second_offense_penalty' => 'Expulsion Recommendation',
                'third_offense_penalty' => 'Expulsion',
            ],
            [
                'name' => 'Bullying',
                'description' => 'Harassment or intimidation',
                'category' => 'Grave',
                'first_offense_penalty' => 'Suspension (5 days)',
                'second_offense_penalty' => 'Suspension (10 days)',
                'third_offense_penalty' => 'Expulsion Recommendation',
            ],
            [
                'name' => 'Other',
                'description' => 'Other violations not listed',
                'category' => 'Minor',
                'first_offense_penalty' => 'Discretion of Officer',
                'second_offense_penalty' => 'Discretion of OSA',
                'third_offense_penalty' => 'Discretion of OSA',
            ],
        ];

        foreach ($violations as $violation) {
            ViolationType::firstOrCreate(
                ['name' => $violation['name']], // Check by name
                $violation // Create with these attributes if missing
            );
        }
    }
}
