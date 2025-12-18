# CSU Violation & Ticketing System

A comprehensive violation management system for Cagayan State University featuring real-time QR code scanning, student lookup, and violation recording.

## 🚀 Quick Start

### Prerequisites
- PHP 8.1+
- Node.js 18+
- MySQL 8.0+
- Composer
- npm

### Installation

1. **Clone and Setup Backend**
   ```bash
   cd C:\laragon\www\IT110
   composer install
   cp .env.example .env
   php artisan key:generate
   ```

2. **Configure Database**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=final_IT110
   DB_USERNAME=root
   DB_PASSWORD=
   ```

3. **Run Migrations**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

4. **Install Frontend Dependencies**
   ```bash
   cd "110 figma"
   npm install
   ```

5. **Start Development Servers**
   ```bash
   # Option 1: Automated
   .\start-dev.ps1
   
   # Option 2: Manual
   # Terminal 1
   php artisan serve
   
   # Terminal 2
   cd "110 figma"
   npm run dev
   ```

6. **Access Application**
   - Frontend: http://localhost:3000
   - Backend: http://127.0.0.1:8000
   - API: http://127.0.0.1:8000/api

## 📁 Project Structure

```
IT110/
├── 110 figma/                    # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ScannerPage.tsx  # Main scanner interface
│   │   │   ├── QRScanner.tsx    # Camera scanner component
│   │   │   ├── Dashboard.tsx    # Admin dashboard
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.ts           # API service layer
│   │   ├── config/
│   │   │   └── api.ts           # API configuration
│   │   └── pages/               # Page components
│   ├── .env                     # Frontend environment
│   ├── vite.config.ts           # Vite configuration
│   └── package.json             # Frontend dependencies
│
├── app/
│   ├── Http/Controllers/Api/    # API Controllers
│   ├── Models/                  # Eloquent models
│   └── Mail/                    # Email templates
│
├── routes/
│   ├── api.php                  # API routes
│   └── web.php                  # Web routes
│
├── config/
│   ├── cors.php                 # CORS configuration
│   └── ...
│
├── database/
│   ├── migrations/              # Database migrations
│   ├── seeders/                 # Database seeders
│   └── factories/               # Model factories
│
├── INTEGRATION-GUIDE.md         # Technical integration docs
├── QUICKSTART.md                # Quick start guide
├── INTEGRATION-SUMMARY.md       # Integration summary
├── DEPLOYMENT-CHECKLIST.md      # Deployment checklist
└── start-dev.ps1                # Development startup script
```

## 🎯 Features

### 📷 QR Code Scanner
- Real-time camera-based QR scanning
- Manual student ID input fallback
- Permission handling and user guidance
- Error recovery and retry mechanisms

### 👨‍🎓 Student Management
- Student profile lookup
- College and program information
- Year level tracking
- Status verification

### 📝 Violation Recording
- Dynamic violation types from database
- Detailed violation descriptions
- Location and timestamp tracking
- Immediate ticket creation

### 📊 Dashboard & Analytics
- Real-time violation statistics
- Ticket management
- Appeal processing
- Sanction tracking

### 🔐 Security & Authentication
- Sanctum-based API authentication
- Role-based access control
- CORS configuration
- Secure session management

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 6.3.5
- **UI Library**: Custom components with Radix UI
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **QR Scanner**: html5-qrcode

### Backend
- **Framework**: Laravel 11.x
- **Database**: MySQL 8.0
- **Authentication**: Laravel Sanctum
- **Email**: Laravel Mail
- **Queue**: Database driver

## 📱 Core Workflows

### Violation Recording Flow
```
1. Scanner Page → Open QR Scanner
2. Scan QR Code → Extract Student ID
3. API Call → GET /api/students/{id}
4. Display Student Info
5. Fill Violation Form
6. API Call → POST /api/tickets
7. Success Confirmation
```

### Student Lookup Flow
```
1. Enter Student ID (Manual/QR)
2. API Request to Backend
3. Database Query
4. Return Student Data
5. Display in UI
```

## 🔌 API Endpoints

### Public Endpoints
```
GET  /api/students/{student_number}  - Get student details
GET  /api/violations                 - Get violation types
POST /api/tickets                    - Create violation ticket
```

### Protected Endpoints (Requires Auth)
```
GET  /api/tickets                    - List all tickets
GET  /api/tickets/{id}               - Get ticket details
POST /api/tickets/{id}/sanction      - Add sanction
GET  /api/dashboard/stats            - Get statistics
POST /api/appeals                    - Create appeal
PUT  /api/appeals/{id}/resolve       - Resolve appeal
```

## 📚 Documentation

- **[INTEGRATION-GUIDE.md](110%20figma/INTEGRATION-GUIDE.md)** - Detailed technical integration documentation
- **[QUICKSTART.md](QUICKSTART.md)** - Quick setup and testing guide
- **[INTEGRATION-SUMMARY.md](INTEGRATION-SUMMARY.md)** - Summary of integration work
- **[DEPLOYMENT-CHECKLIST.md](DEPLOYMENT-CHECKLIST.md)** - Production deployment guide

## 🧪 Testing

### Manual Testing
1. Start both servers
2. Navigate to Scanner page
3. Test QR scanning or manual input
4. Verify student lookup
5. Submit violation form
6. Confirm ticket creation

### API Testing
```bash
# Test student lookup
curl http://127.0.0.1:8000/api/students/23-1025

# Test violations list
curl http://127.0.0.1:8000/api/violations

# Test ticket creation
curl -X POST http://127.0.0.1:8000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "student_id_number": "23-1025",
    "violation_type_id": 1,
    "location": "CCIS Building",
    "remarks": "Test violation"
  }'
```

## 🔧 Configuration

### Frontend Environment (.env)
```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_APP_URL=http://127.0.0.1:8000
```

### Backend Environment (.env)
```env
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_DATABASE=final_IT110
# ... other settings
```

### Vite Proxy Configuration
```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:8000',
      changeOrigin: true,
    },
  },
}
```

## 🐛 Troubleshooting

### Common Issues

**Camera Not Working**
- Ensure using HTTPS or localhost
- Check browser permissions
- Click "Check Permissions Manually" button

**API Connection Failed**
- Verify Laravel server is running on port 8000
- Check `.env` file has correct API URL
- Review CORS configuration

**CORS Errors**
```bash
php artisan config:cache
```

**Build Errors**
```bash
cd "110 figma"
rm -rf node_modules
npm install
```

## 🚢 Deployment

### Development
```bash
.\start-dev.ps1
```

### Production
See [DEPLOYMENT-CHECKLIST.md](DEPLOYMENT-CHECKLIST.md) for complete deployment guide.

Quick steps:
1. Build React app: `npm run build`
2. Configure Laravel for production
3. Set up database and migrations
4. Configure web server
5. Set up SSL/HTTPS
6. Deploy and test

## 📊 Database Schema

### Key Tables
- `students` - Student information
- `violations` - Violation records
- `violation_types` - Types of violations
- `tickets` - Violation tickets
- `sanctions` - Applied sanctions
- `appeals` - Student appeals
- `users` - System users
- `colleges` - College information

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📄 License

Private project for Cagayan State University

## 👥 Team

- Development Team - CSU IT110
- Project Year: 2024-2025

## 📞 Support

For issues or questions:
1. Check documentation
2. Review browser console errors
3. Check Laravel logs: `storage/logs/laravel.log`
4. Verify database connections
5. Test API endpoints directly

## 🎯 Roadmap

### Completed ✅
- QR code scanner integration
- Student lookup system
- Violation recording
- API service layer
- Real-time data flow
- Documentation

### Future Enhancements
- [ ] Mobile app version
- [ ] Offline support
- [ ] Push notifications
- [ ] Advanced reporting
- [ ] Export functionality
- [ ] Photo evidence upload
- [ ] Multi-language support

---

**Current Version**: 1.0.0  
**Last Updated**: December 13, 2025  
**Status**: Production Ready
