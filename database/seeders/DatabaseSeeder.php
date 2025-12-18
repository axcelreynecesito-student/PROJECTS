<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Seed in the correct order based on dependencies
        $this->call([
            ViolationTypeSeeder::class,  // Independent - no dependencies (10 records)
            CollegeSeeder::class,         // Independent - no dependencies (10 records)
            UserSeeder::class,            // Independent - no dependencies (10 records)
            StudentSeeder::class,         // Depends on Colleges (10 records)
            TicketSeeder::class,          // Depends on Students, Users, ViolationTypes (10 records)
            ViolationSeeder::class,       // Depends on Students, Users, ViolationTypes (10 records)
            SanctionSeeder::class,        // Depends on Tickets (10 records)
            AppealSeeder::class,          // Depends on Tickets and Users (10 records)
        ]);
    }
}
