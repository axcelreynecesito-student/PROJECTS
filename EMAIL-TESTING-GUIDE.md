# Email Testing Guide - Step by Step

## ✅ Prerequisites Checklist

Before testing, ensure you have completed:

1. **Gmail App Password Setup**
   - [ ] 2-Step Verification enabled on your Gmail
   - [ ] App Password generated (16 characters)
   - [ ] `.env` file updated with Gmail credentials

2. **Configuration**
   - [ ] `MAIL_MAILER=smtp`
   - [ ] `MAIL_HOST=smtp.gmail.com`
   - [ ] `MAIL_PORT=587`
   - [ ] `MAIL_USERNAME=your-email@gmail.com`
   - [ ] `MAIL_PASSWORD=your-16-char-app-password`
   - [ ] `MAIL_ENCRYPTION=tls`
   - [ ] `MAIL_FROM_ADDRESS=your-email@gmail.com`

3. **Clear Laravel Cache**
   ```bash
   php artisan config:clear
   php artisan cache:clear
   ```

---

## 📧 Testing Methods

### Method 1: Test via Scanner Interface (Full Flow)

#### Step 1: Start Servers
```bash
# Terminal 1 - Laravel API
php artisan serve

# Terminal 2 - React Frontend  
cd resources/qr-scanner/csu-scanner
npm run dev

# Terminal 3 - Queue Worker (for background emails)
php artisan queue:work
```

#### Step 2: Update Test Student Email
```bash
php artisan tinker
```

In Tinker, run:
```php
$student = App\Models\Student::where('student_number', '221-1045')->first();
$student->email = 'your-test-email@gmail.com';  // Use your actual email
$student->save();
exit
```

#### Step 3: Create Violation via Scanner
1. Open browser: `http://localhost:5174/scanner`
2. Enter student number: `221-1045`
3. Click "Issue Violation"
4. Fill out:
   - **Location**: "Main Gate"
   - **Violation**: Select "Littering"
   - **Description**: "Student threw wrapper on the ground"
5. Click "Submit Violation Report"
6. **Check your email inbox!**

---

### Method 2: Quick Test via Tinker

```bash
php artisan tinker
```

Run this code:
```php
// Get a student (update email first)
$student = App\Models\Student::first();
$student->email = 'your-test-email@gmail.com';
$student->save();

// Get a violation type
$violationType = App\Models\ViolationType::first();

// Get a user (guard)
$user = App\Models\User::first();

// Create a test ticket
$ticket = App\Models\Ticket::create([
    'student_id' => $student->id,
    'violation_type_id' => $violationType->id,
    'user_id' => $user->id,
    'location' => 'Test Location - Main Gate',
    'offense_count' => 1,
    'penalty_applied' => $violationType->first_offense_penalty,
    'status' => 'Pending',
    'remarks' => 'This is a test violation for email testing purposes.',
]);

// Send email manually
Mail::to($student->email)->send(new App\Mail\ViolationTicketMail($ticket));

// Should see: null (means success - no error thrown)
```

Exit tinker:
```php
exit
```

**Check your email!**

---

### Method 3: Test via API Call (Postman/Thunder Client)

**Endpoint:** `POST http://127.0.0.1:8000/api/tickets`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "student_id_number": "221-1045",
  "violation_type_id": 1,
  "location": "Library - 2nd Floor",
  "remarks": "Student was making excessive noise during study hours. Disturbing other students.",
  "officer_id": "SCANNER-001"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Ticket created successfully",
  "data": {
    "ticket_id": 1,
    "offense_count": 1,
    "penalty": "Written Warning",
    "email_sent": true
  }
}
```

**Check your email!**

---

## 🔍 Troubleshooting

### Email Not Received?

#### 1. Check Queue Status
If using queues:
```bash
php artisan queue:work
```

Check failed jobs:
```bash
php artisan queue:failed
```

#### 2. Check Laravel Logs
```bash
# Windows
type storage\logs\laravel.log
```

Look for email-related errors.

#### 3. Test SMTP Connection
Create `routes/web.php` test route:
```php
Route::get('/test-email', function () {
    try {
        Mail::raw('Test email from Laravel', function ($message) {
            $message->to('your-email@gmail.com')
                    ->subject('Test Email');
        });
        return 'Email sent successfully!';
    } catch (\Exception $e) {
        return 'Error: ' . $e->getMessage();
    }
});
```

Visit: `http://127.0.0.1:8000/test-email`

#### 4. Common Issues

**"Authentication failed"**
- Double-check app password (remove spaces)
- Verify 2-Step Verification is enabled
- Regenerate app password

**"Connection timeout"**
- Check firewall/antivirus
- Try port 465 with SSL instead of 587 with TLS:
  ```env
  MAIL_PORT=465
  MAIL_ENCRYPTION=ssl
  ```

**"530 5.7.0 Must issue a STARTTLS command"**
- Ensure `MAIL_ENCRYPTION=tls`
- Port should be 587

**Email in spam folder**
- Check spam/junk folder
- Mark as "Not Spam" to train Gmail

**Student email is fake**
- All seeded students have `@gmail.com` emails
- Update test student email to your actual email:
  ```bash
  php artisan tinker
  $student = App\Models\Student::find(1);
  $student->email = 'your-real-email@gmail.com';
  $student->save();
  ```

---

## 📝 Verify Email Contains

Your email should include:
- ✅ Subject: "Violation Notice - [Violation Type]"
- ✅ Student name and ID
- ✅ Violation type
- ✅ Location
- ✅ Date and time
- ✅ Offense count (1st, 2nd, or 3rd)
- ✅ Penalty assigned
- ✅ Description/remarks
- ✅ Next steps instructions
- ✅ Professional CSU branding

---

## 🎯 Quick Validation Commands

**Check mail configuration:**
```bash
php artisan tinker
config('mail.mailers.smtp')
config('mail.from')
```

**Test student email:**
```bash
php artisan tinker
App\Models\Student::where('student_number', '221-1045')->first()->email
```

**Count tickets created:**
```bash
php artisan tinker
App\Models\Ticket::count()
```

**View latest ticket:**
```bash
php artisan tinker
App\Models\Ticket::with('student', 'violationType')->latest()->first()
```

---

## ✅ Success Criteria

You've successfully implemented email functionality when:
1. Ticket is created in database
2. Email arrives in student's inbox (check spam)
3. Email contains all violation details
4. Email looks professional and formatted
5. No errors in Laravel logs

---

## 🚀 Next Steps (Optional Improvements)

1. **Queue Emails** - For better performance:
   - Already implemented (`implements ShouldQueue`)
   - Run: `php artisan queue:work`

2. **Email Templates** - Create variations:
   - Appeal confirmation email
   - Penalty reminder email
   - Violation resolved email

3. **Email Notifications**:
   - CC OSAS office
   - Notify parent for serious violations
   - Summary reports to admin

4. **Production Setup**:
   - Use dedicated email service (SendGrid, Mailgun)
   - Set up email tracking
   - Add unsubscribe links (if required)
