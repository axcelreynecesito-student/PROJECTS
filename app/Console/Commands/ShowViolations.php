<?php

namespace App\Console\Commands;

use App\Models\Violation;
use Illuminate\Console\Command;

class ShowViolations extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'violations:show';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Display all violations with student information.';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $violations = Violation::with(['student', 'violationType', 'issuedBy'])->latest('violation_date')->get();

        if ($violations->isEmpty()) {
            $this->info('No violations found.');
            return Command::SUCCESS;
        }

        $this->info("Total Violations: {$violations->count()}\n");

        $headers = ['ID', 'Student', 'Student ID', 'Violation Type', 'Location', 'Status', 'Date', 'Guard'];
        $data = $violations->map(function ($violation) {
            return [
                $violation->id,
                $violation->student->first_name . ' ' . $violation->student->last_name,
                $violation->student->student_number,
                $violation->violationType->name ?? 'N/A',
                $violation->location,
                $violation->status,
                $violation->violation_date->format('M d, Y'),
                $violation->issuedBy->name ?? 'N/A',
            ];
        });

        $this->table($headers, $data);

        return Command::SUCCESS;
    }
}
