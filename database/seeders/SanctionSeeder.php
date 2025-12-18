<?php

namespace Database\Seeders;

use App\Models\Sanction;
use App\Models\Ticket;
use Illuminate\Database\Seeder;

class SanctionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get tickets (should already exist from TicketSeeder)
        $tickets = Ticket::all();

        // Ensure we have enough tickets
        if ($tickets->count() < 10) {
            throw new \Exception('Please seed Tickets first.');
        }

        // Create exactly 10 Sanctions
        for ($i = 0; $i < 10; $i++) {
            Sanction::factory()->create([
                'ticket_id' => $tickets->random()->id,
            ]);
        }
    }
}
