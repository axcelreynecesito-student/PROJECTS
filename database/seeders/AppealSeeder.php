<?php

namespace Database\Seeders;

use App\Models\Appeal;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Database\Seeder;

class AppealSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get tickets and users (should already exist from previous seeders)
        $tickets = Ticket::all();
        $users = User::all();

        // Ensure we have enough records
        if ($tickets->count() < 10 || $users->count() < 10) {
            throw new \Exception('Please seed Tickets and Users first.');
        }

        // Create exactly 10 Appeals
        for ($i = 0; $i < 10; $i++) {
            $reviewedBy = fake()->boolean(50) ? $users->random()->id : null;
            Appeal::factory()->create([
                'ticket_id' => $tickets->random()->id,
                'reviewed_by' => $reviewedBy,
                'reviewed_at' => $reviewedBy ? fake()->dateTimeBetween('-1 week', 'now') : null,
            ]);
        }
    }
}
