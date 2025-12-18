<?php

namespace App\Console\Commands;

use App\Mail\ViolationTicketMail;
use App\Models\Student;
use App\Models\Ticket;
use App\Models\User;
use App\Models\ViolationType;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class TestViolationEmail extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'email:test-violation {email?}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send a test violation email notification';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🧪 Testing Violation Email System...');
        $this->newLine();

        // Get email address
        $email = $this->argument('email') ?? $this->ask('Enter the email address to send test to');

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('❌ Invalid email address!');
            return 1;
        }

        // Get or create test student
        $student = Student::first();
        if (!$student) {
            $this->error('❌ No students found in database. Please run seeders first.');
            return 1;
        }

        // Temporarily update student email
        $originalEmail = $student->email;
        $student->email = $email;
        $student->save();

        $this->info("📧 Using student: {$student->first_name} {$student->last_name} ({$student->student_number})");

        // Get violation type
        $violationType = ViolationType::first();
        if (!$violationType) {
            $this->error('❌ No violation types found. Please run seeders first.');
            return 1;
        }

        // Get user
        $user = User::first();
        if (!$user) {
            $this->error('❌ No users found. Please run seeders first.');
            return 1;
        }

        // Create test ticket
        $this->info('🎫 Creating test violation ticket...');
        $ticket = Ticket::create([
            'student_id' => $student->id,
            'violation_type_id' => $violationType->id,
            'user_id' => $user->id,
            'location' => 'Test Location - Main Gate',
            'offense_count' => 1,
            'penalty_applied' => $violationType->first_offense_penalty,
            'status' => 'Pending',
            'remarks' => "Violation: {$violationType->name}\n\nThis is a TEST email notification sent from the Laravel Violation System.\n\nDescription: This is a test violation created to verify email functionality.",
        ]);

        $this->info("✅ Ticket #{$ticket->id} created");
        $this->newLine();

        // Send email
        $this->info('📨 Sending email...');
        
        try {
            Mail::to($email)->send(new ViolationTicketMail($ticket));
            
            $this->newLine();
            $this->info('✅ Email sent successfully!');
            $this->newLine();
            $this->info('📬 Check your inbox: ' . $email);
            $this->warn('⚠️  If not received, check:');
            $this->line('   - Spam/Junk folder');
            $this->line('   - Gmail SMTP credentials in .env');
            $this->line('   - Laravel logs: storage/logs/laravel.log');
            $this->newLine();

            // Show ticket details
            $this->table(
                ['Field', 'Value'],
                [
                    ['Ticket ID', '#' . str_pad($ticket->id, 6, '0', STR_PAD_LEFT)],
                    ['Student', $student->first_name . ' ' . $student->last_name],
                    ['Student Number', $student->student_number],
                    ['Violation', $violationType->name],
                    ['Penalty', $violationType->first_offense_penalty],
                    ['Location', $ticket->location],
                    ['Email To', $email],
                ]
            );

            // Restore original email
            $student->email = $originalEmail;
            $student->save();

            return 0;

        } catch (\Exception $e) {
            $this->newLine();
            $this->error('❌ Failed to send email!');
            $this->error('Error: ' . $e->getMessage());
            $this->newLine();
            $this->warn('💡 Troubleshooting:');
            $this->line('   1. Check your .env file:');
            $this->line('      - MAIL_MAILER=smtp');
            $this->line('      - MAIL_HOST=smtp.gmail.com');
            $this->line('      - MAIL_PORT=587');
            $this->line('      - MAIL_ENCRYPTION=tls');
            $this->line('      - MAIL_USERNAME=your-email@gmail.com');
            $this->line('      - MAIL_PASSWORD=your-app-password');
            $this->line('   2. Run: php artisan config:clear');
            $this->line('   3. See GMAIL-SETUP-INSTRUCTIONS.md');
            $this->newLine();

            // Restore original email
            $student->email = $originalEmail;
            $student->save();

            return 1;
        }
    }
}
