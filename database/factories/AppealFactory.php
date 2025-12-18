<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Appeal>
 */
class AppealFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'ticket_id' => \App\Models\Ticket::factory(),
            'student_reason' => fake()->paragraph(3),
            'evidence_file' => fake()->optional(0.6)->url(), // 60% chance of having evidence
            'osas_verdict' => null, // Will be set when reviewed
            'reviewed_by' => null, // Will be set when reviewed
            'reviewed_at' => null, // Will be set when reviewed
        ];
    }
}
