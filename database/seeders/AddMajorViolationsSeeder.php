<?php

namespace Database\Seeders;

use App\Models\ViolationType;
use Illuminate\Database\Seeder;

class AddMajorViolationsSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            'Theft' => 'Grave',
            'Physical Assault' => 'Grave',
            'Bullying' => 'Major'
        ];

        foreach ($types as $name => $category) {
            ViolationType::firstOrCreate(
                ['name' => $name],
                [
                    'description' => $name,
                    'category' => $category,
                    'first_offense_penalty' => 'Suspension',
                    'second_offense_penalty' => 'Expulsion',
                    'third_offense_penalty' => 'Expulsion',
                ]
            );
        }
    }
}
