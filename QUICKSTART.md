# Quick Start Guide

## Starting the Development Environment

### Option 1: Quick Start Script (Recommended)

Run the PowerShell script to start both servers automatically:

```powershell
.\start-dev.ps1
```

This will:
- Start Laravel backend on http://127.0.0.1:8000
- Start React frontend on http://localhost:3000
- Open the frontend in your browser

### Option 2: Manual Start

**Terminal 1 - Laravel Backend:**
```bash
cd C:\laragon\www\IT110
php artisan serve
```

**Terminal 2 - React Frontend:**
```bash
cd "C:\laragon\www\IT110\110 figma"
npm run dev
```

## First Time Setup

1. **Install Dependencies:**
   ```bash
   cd "C:\laragon\www\IT110\110 figma"
   npm install
   ```

2. **Configure Environment:**
   - Check that `110 figma/.env` exists with correct API URL
   - Ensure Laravel `.env` has correct database settings

3. **Start Development:**
   - Run `.\start-dev.ps1` or start servers manually

## Using the Scanner

1. Navigate to the Scanner page in the application
2. Click "Start QR Scan" to activate camera
3. Allow camera permissions when prompted
4. Scan a student QR code OR enter ID manually
5. Fill in violation details
6. Submit to record the violation

## Testing

### Test Student IDs
Use any student ID from your database, for example:
- Look in the `students` table in MySQL
- Use the student number format from your data

### API Testing
Test endpoints directly:
```bash
# Get violations
curl http://127.0.0.1:8000/api/violations

# Get student (replace with actual ID)
curl http://127.0.0.1:8000/api/students/23-1025
```

## Troubleshooting

### Camera Not Working
- Ensure you're using HTTPS or localhost
- Check browser permissions
- Click "Check Permissions Manually" in the scanner

### API Connection Failed
- Verify Laravel is running on port 8000
- Check `.env` file has correct API URL
- Review Laravel logs for errors

### CORS Issues
- Ensure `config/cors.php` includes your frontend URL
- Run: `php artisan config:cache`

## File Structure

```
IT110/
├── 110 figma/              # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ScannerPage.tsx    # Scanner UI
│   │   │   └── QRScanner.tsx      # Camera component
│   │   ├── services/
│   │   │   └── api.ts             # API service
│   │   └── config/
│   │       └── api.ts             # API config
│   ├── .env                       # Frontend env
│   └── vite.config.ts             # Vite config
├── routes/
│   ├── api.php                    # API routes
│   └── web.php                    # Web routes
├── config/
│   └── cors.php                   # CORS config
└── start-dev.ps1                  # Start script
```

## Next Steps

- Read [INTEGRATION-GUIDE.md](110%20figma/INTEGRATION-GUIDE.md) for detailed documentation
- Customize the scanner UI in `ScannerPage.tsx`
- Add more API endpoints as needed
- Configure production build settings

## Support

For issues or questions:
1. Check browser console for errors
2. Review Laravel logs: `storage/logs/laravel.log`
3. Verify database connectivity
4. Check network tab in browser DevTools
