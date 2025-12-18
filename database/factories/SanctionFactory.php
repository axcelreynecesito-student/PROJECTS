<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Sanction>
 */
class SanctionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = fake()->randomElement(['Community Service', 'Suspension', 'Counseling']);
        $requiredHours = $type === 'Community Service' ? fake()->numberBetween(4, 16) : null;
        $startDate = fake()->dateTimeBetween('-1 week', 'now');
        $deadlineDate = fake()->dateTimeBetween($startDate, '+2 months');

        return [
            'ticket_id' => \App\Models\Ticket::factory(),
            'type' => $type,
            'required_hours' => $requiredHours,
            'hours_completed' => $requiredHours ? fake()->numberBetween(0, $requiredHours) : 0,
            'start_date' => $startDate,
            'deadline_date' => $deadlineDate,
            'status' => fake()->randomElement(['Ongoing', 'Completed', 'Failed']),
        ];
    }
}
