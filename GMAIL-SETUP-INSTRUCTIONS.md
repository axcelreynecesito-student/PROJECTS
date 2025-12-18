# Gmail SMTP Setup Instructions

## Step 1: Enable 2-Step Verification

1. Go to your Google Account: https://myaccount.google.com/
2. Click on **Security** in the left sidebar
3. Under "How you sign in to Google", enable **2-Step Verification**
4. Follow the prompts to set it up

## Step 2: Generate App Password

1. After enabling 2-Step Verification, go back to Security
2. Under "How you sign in to Google", click on **App passwords**
   - Or go directly to: https://myaccount.google.com/apppasswords
3. Click **Select app** → Choose "Mail"
4. Click **Select device** → Choose "Other (Custom name)"
5. Type: "Laravel CSU Violation System"
6. Click **Generate**
7. **COPY** the 16-character app password (it will look like: `abcd efgh ijkl mnop`)

## Step 3: Update .env File

Open your `.env` file and update these values:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com           # ← Your Gmail address
MAIL_PASSWORD=abcdefghijklmnop                # ← Paste app password (remove spaces)
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="your-email@gmail.com"     # ← Same Gmail address
MAIL_FROM_NAME="CSU Violation System"
```

**Important:** 
- Remove all spaces from the app password when pasting
- Use your actual Gmail address
- Keep the app password secure (don't commit it to Git)

## Step 4: Test Configuration

After setup, restart your Laravel server:
```bash
php artisan config:clear
php artisan serve
```

## Troubleshooting

### "Less secure app access"
- Gmail no longer supports this
- You MUST use App Passwords with 2-Step Verification

### "Authentication failed"
- Double-check your email address
- Ensure app password has no spaces
- Verify 2-Step Verification is enabled

### "Connection timeout"
- Check your firewall/antivirus
- Try port 465 with `MAIL_ENCRYPTION=ssl` instead

### Still not working?
- Clear config cache: `php artisan config:clear`
- Check Laravel logs: `storage/logs/laravel.log`
