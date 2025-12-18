<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\College>
 */
class CollegeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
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
            'College of Science',
            'College of Computer Science',
            'College of Humanities',
            'College of Social Sciences',
            'College of Fine Arts',
        ];

        return [
            'name' => fake()->randomElement($collegeNames),
            'code' => strtoupper(fake()->unique()->bothify('???')), // e.g., "ENG", "BSA"
        ];
    }
}
