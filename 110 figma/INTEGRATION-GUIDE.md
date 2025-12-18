# React Frontend & Laravel Backend Integration Guide

This document explains how the React frontend (110 figma folder) is integrated with the Laravel backend and camera scanner functionality.

## 🏗️ Architecture Overview

The application consists of:
- **React Frontend** (`110 figma/`): Modern React SPA with TypeScript
- **Laravel Backend** (root directory): RESTful API and business logic
- **Camera Scanner**: QR code scanning using html5-qrcode library

## 📁 Key Files & Directories

### Frontend (110 figma/)
```
110 figma/
├── src/
│   ├── components/
│   │   ├── ScannerPage.tsx      # Main scanner UI with API integration
│   │   └── QRScanner.tsx         # Camera QR code scanner component
│   ├── services/
│   │   └── api.ts                # API service layer for backend calls
│   ├── config/
│   │   └── api.ts                # API endpoints configuration
│   ├── App.tsx                   # Main application component
│   └── main.tsx                  # Application entry point
├── .env                          # Environment variables
├── vite.config.ts                # Vite configuration with proxy
└── package.json                  # Dependencies including html5-qrcode
```

### Backend (Laravel)
```
├── routes/
│   ├── api.php                   # API endpoints
│   └── web.php                   # Web routes
├── app/Http/Controllers/Api/     # API controllers
├── config/
│   └── cors.php                  # CORS configuration
└── .env                          # Laravel environment
```

## 🔌 API Integration

### API Service (`src/services/api.ts`)

The API service provides methods to interact with the Laravel backend:

```typescript
// Get student by student number
apiService.getStudent(studentNumber)

// Get violation types
apiService.getViolationTypes()

// Create ticket (record violation)
apiService.createTicket(payload)

// Login
apiService.login(email, password)
```

### Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students/{student_number}` | Get student information |
| GET | `/api/violations` | Get violation types |
| POST | `/api/tickets` | Create new ticket |
| POST | `/api/login` | Authenticate user |
| GET | `/api/dashboard/stats` | Get dashboard statistics |

## 📷 Camera Scanner Integration

### QRScanner Component (`src/components/QRScanner.tsx`)

The QR scanner uses the `html5-qrcode` library loaded from CDN:

**Features:**
- Real-time QR code scanning
- Camera permission handling
- Error states and user guidance
- Responsive design
- Manual permission check button

**Usage:**
```tsx
<QRScanner
  onScanSuccess={(decodedText) => {
    // Handle scanned student ID
  }}
  onScanFailure={(error) => {
    // Handle scan error
  }}
  onClose={() => {
    // Close scanner
  }}
/>
```

### ScannerPage Component (`src/components/ScannerPage.tsx`)

Complete workflow:
1. **Scan Step**: QR scanning or manual ID input
2. **Form Step**: Violation details form with live student data
3. **Success Step**: Confirmation and navigation

## 🚀 Getting Started

### 1. Start Laravel Backend

```bash
# In project root
cd C:\laragon\www\IT110
php artisan serve
```

The Laravel backend will run on `http://127.0.0.1:8000`

### 2. Start React Frontend

```bash
# In frontend directory
cd "C:\laragon\www\IT110\110 figma"
npm install
npm run dev
```

The React app will run on `http://localhost:3000`

### 3. Environment Configuration

**Frontend `.env`** (`110 figma/.env`):
```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_APP_URL=http://127.0.0.1:8000
```

**Backend `.env`** (root `.env`):
```env
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=final_IT110
# ... other config
```

## 🔄 Data Flow

### Recording a Violation

```
┌─────────────┐      ┌──────────────┐      ┌────────────┐
│   Scanner   │─────>│ QRScanner    │─────>│  Laravel   │
│   Page      │      │  Component   │      │    API     │
└─────────────┘      └──────────────┘      └────────────┘
       │                    │                      │
       │ 1. Open scanner    │                      │
       │─────────────────>  │                      │
       │                    │ 2. Scan QR code      │
       │                    │──────────────────>   │
       │                    │                      │
       │ 3. Return ID       │                      │
       │<─────────────────  │                      │
       │                                           │
       │ 4. GET /students/{id}                     │
       │───────────────────────────────────────>  │
       │                                           │
       │ 5. Student data                           │
       │<─────────────────────────────────────── │
       │                                           │
       │ 6. Display form with student info         │
       │                                           │
       │ 7. POST /tickets (violation data)         │
       │───────────────────────────────────────>  │
       │                                           │
       │ 8. Success response                       │
       │<─────────────────────────────────────── │
       │                                           │
       │ 9. Show success screen                    │
       └───────────────────────────────────────┘
```

## 🛠️ Development Workflow

### Adding New API Endpoints

1. **Backend**: Add route in `routes/api.php`
2. **Backend**: Create/update controller in `app/Http/Controllers/Api/`
3. **Frontend**: Add endpoint to `src/config/api.ts`
4. **Frontend**: Add method to `src/services/api.ts`
5. **Frontend**: Use in components

### Example:

**Backend** (`routes/api.php`):
```php
Route::get('/colleges', [CollegeController::class, 'index']);
```

**Frontend** (`src/config/api.ts`):
```typescript
export const API_ENDPOINTS = {
  // ...
  getColleges: '/colleges',
};
```

**Frontend** (`src/services/api.ts`):
```typescript
async getColleges(): Promise<ApiResponse<College[]>> {
  return this.request<College[]>(API_ENDPOINTS.getColleges);
}
```

## 🔧 Configuration Details

### Vite Proxy Configuration

The Vite dev server proxies API requests to Laravel:

```typescript
// vite.config.ts
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:8000',
      changeOrigin: true,
      secure: false,
    },
  },
}
```

This allows the frontend to make requests to `/api/*` without CORS issues.

### CORS Configuration

Laravel is configured to accept requests from the React dev server:

```php
// config/cors.php
'allowed_origins' => [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    // ...
],
```

## 📦 Building for Production

### Build React Frontend

```bash
cd "C:\laragon\www\IT110\110 figma"
npm run build
```

This creates a `build/` directory with optimized static files.

### Serve React from Laravel

1. Copy build files to Laravel's `public` directory
2. Update Laravel routes to serve the React app
3. Configure web server (Apache/Nginx) to route all requests to `index.php`

## 🧪 Testing the Integration

### Test Student Lookup

1. Start both servers (Laravel and React)
2. Open http://localhost:3000
3. Navigate to Scanner page
4. Enter a test student ID (from database)
5. Verify student data loads correctly

### Test Violation Recording

1. Complete student lookup
2. Fill violation form
3. Submit and verify API call in browser DevTools Network tab
4. Check Laravel logs for request processing
5. Verify data in database

## 🐛 Troubleshooting

### CORS Errors

- Verify Laravel backend is running on port 8000
- Check `config/cors.php` includes frontend URL
- Clear Laravel config cache: `php artisan config:cache`

### API Connection Failed

- Verify `.env` file in frontend has correct API URL
- Check Laravel is running: `php artisan serve`
- Test API directly: `curl http://127.0.0.1:8000/api/violations`

### Camera Not Working

- Ensure HTTPS or localhost (camera requires secure context)
- Check browser permissions
- Try the "Check Permissions Manually" button in scanner
- Check browser console for errors

### Build Issues

- Clear node_modules: `rm -rf node_modules; npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check Node.js version compatibility

## 📚 Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [html5-qrcode Library](https://github.com/mebjas/html5-qrcode)

## 🎯 Key Features

✅ Real-time camera QR scanning  
✅ Manual student ID input fallback  
✅ Live API integration with Laravel backend  
✅ Responsive design for mobile and desktop  
✅ Error handling and user feedback  
✅ Form validation  
✅ Real-time violation recording  
✅ Seamless state management  

## 📝 Notes

- The scanner works in modern browsers with camera support
- Camera permissions must be granted by the user
- The app requires both servers running during development
- Production deployment requires building React and serving from Laravel
