<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Student>
 */
class StudentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Generate student ID with prefixes like 231-, 221-, 220-, 241-, 251-
        $prefixes = ['231', '221', '220', '241', '251'];
        $prefix = fake()->randomElement($prefixes);
        $studentNumber = $prefix . '-' . str_pad((string) fake()->numberBetween(1, 9999), 4, '0', STR_PAD_LEFT);
        
        // Generate names
        $firstName = fake()->firstName();
        $lastName = fake()->lastName();
        
        // Generate email from full name (firstname.lastname@csu.edu.ph)
        // Remove special characters and make lowercase
        $emailBase = strtolower(preg_replace('/[^a-zA-Z0-9.]/', '', $firstName . '.' . $lastName));
        $email = $emailBase . '@csu.edu.ph';

        return [
            'student_number' => $studentNumber,
            'first_name' => $firstName,
            'last_name' => $lastName,
            'email' => $email,
            'phone_number' => fake()->optional()->phoneNumber(),
            'college_id' => \App\Models\College::factory(),
            'year_level' => fake()->randomElement(['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year']),
            'qr_code_data' => fake()->optional()->uuid(),
        ];
    }
}
