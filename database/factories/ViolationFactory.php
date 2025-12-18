<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Violation>
 */
class ViolationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $offenseCount = fake()->numberBetween(1, 3);
        $penalties = [
            1 => fake()->randomElement(['Warning', 'Community Service (4 hours)', 'Written Reprimand']),
            2 => fake()->randomElement(['Community Service (8 hours)', 'Suspension (3 days)', 'Fine: ₱500']),
            3 => fake()->randomElement(['Suspension (1 week)', 'Community Service (16 hours)', 'Fine: ₱1,000']),
        ];

        $locations = [
            'Main Gate Checkpoint',
            'Library',
            'Cafeteria',
            'Student Center',
            'Parking Lot',
            'Dormitory',
            'Sports Complex',
            'Laboratory',
            'Computer Lab',
            'Classroom Building',
        ];

        $descriptions = [
            'No ID / Improper ID',
            'Improper Uniform',
            'Littering',
            'Smoking / Vaping',
            'Public Display of Affection',
            'Unauthorized Entry',
            'Disruptive Behavior',
            'Late Entry',
            'Improper Parking',
            'Noise Violation',
        ];

        return [
            'student_id' => \App\Models\Student::factory(),
            'violation_type_id' => \App\Models\ViolationType::factory(),
            'user_id' => \App\Models\User::factory(),
            'location' => fake()->randomElement($locations),
            'description' => fake()->optional(0.8)->randomElement($descriptions), // 80% chance of having description
            'status' => fake()->randomElement(['Pending', 'Under Review', 'Resolved', 'Appealed']),
            'offense_count' => $offenseCount,
            'penalty_applied' => $penalties[$offenseCount],
            'evidence_image_path' => fake()->optional(0.5)->url(), // 50% chance of having evidence
            'remarks' => fake()->optional(0.6)->sentence(10),
            'violation_date' => fake()->dateTimeBetween('-30 days', 'now'),
        ];
    }
}
