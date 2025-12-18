<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ViolationType>
 */
class ViolationTypeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $violationNames = [
            'Unauthorized Entry',
            'Littering',
            'Smoking in Non-Smoking Area',
            'Disorderly Conduct',
            'Unauthorized Parking',
            'No ID Badge',
            'Violation of Dress Code',
            'Disruptive Behavior',
            'Unauthorized Use of Facilities',
            'Violation of Curfew',
            'Unauthorized Access',
            'Trespassing',
            'Noise Violation',
            'Vandalism',
            'Unauthorized Photography',
        ];

        $name = fake()->randomElement($violationNames);

        return [
            'name' => $name,
            'description' => fake()->sentence(10),
            'first_offense_penalty' => fake()->randomElement([
                'Warning',
                'Community Service (4 hours)',
                'Written Reprimand',
                'Counseling Session',
            ]),
            'second_offense_penalty' => fake()->randomElement([
                'Community Service (8 hours)',
                'Suspension (3 days)',
                'Fine: ₱500',
                'Counseling + Community Service',
            ]),
            'third_offense_penalty' => fake()->randomElement([
                'Suspension (1 week)',
                'Community Service (16 hours)',
                'Fine: ₱1,000',
                'Academic Probation',
            ]),
        ];
    }
}
