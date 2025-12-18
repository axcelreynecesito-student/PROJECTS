# Violation System Testing Guide

## System Overview
The violation system has been fully integrated from frontend to backend to database.

## What's New

### Backend Changes
1. **Updated ViolationTypeSeeder** - Now includes 10 realistic campus violations:
   - No ID / Improper ID Display
   - Improper Uniform
   - Littering
   - Smoking / Vaping
   - Public Display of Affection
   - Unauthorized Entry
   - Disorderly Conduct
   - Unauthorized Parking
   - Vandalism
   - Cutting Classes

2. **Enhanced TicketController** - Now accepts:
   - `violation_type_id` - Predefined violation from database
   - `custom_violation` - Custom violation text
   - `location` - Required field for where violation occurred
   - `remarks` - Required description of what happened

### Frontend Changes
1. **Violation Selection** - Fetches violations from API dynamically
2. **Location Input** - Required field to specify where violation happened
3. **Description Field** - Required detailed description (max 1000 chars)
4. **Custom Violation** - Option to type custom violation if not in list
5. **Real-time Validation** - Cannot submit without violation, location, and description

## How to Test

### 1. Start Servers
```bash
# Terminal 1 - Laravel API
php artisan serve

# Terminal 2 - React Frontend
cd resources/qr-scanner/csu-scanner
npm run dev
```

### 2. Access the Scanner
Open browser to: **http://localhost:5174/scanner**

### 3. Test Flow
1. Click "Start Scanning" or use Manual Lookup
2. Enter a test student number: `221-1045`
3. Click "Issue Violation"
4. Fill out the form:
   - **Location**: "Main Gate" or "Cafeteria" etc.
   - **Violation Type**: Select from list (e.g., "Littering")
   - **OR Custom Violation**: Type custom text
   - **Description**: Detailed description of incident
5. Click "Submit Violation Report"

### 4. Verify in Database
Check the `tickets` table - you should see:
- `violation_type_id` - ID of selected violation
- `location` - Location you entered
- `remarks` - Contains violation name, description, and your remarks
- `penalty_applied` - Auto-calculated based on offense count

## API Endpoints

### Get Violations
```
GET http://127.0.0.1:8000/api/violations
```

### Get Student
```
GET http://127.0.0.1:8000/api/students/{student_number}
```

### Submit Ticket
```
POST http://127.0.0.1:8000/api/tickets
Content-Type: application/json

{
  "student_id_number": "221-1045",
  "violation_type_id": 3,
  "location": "Main Gate",
  "remarks": "Student was caught littering near the entrance",
  "officer_id": "SCANNER-001"
}
```

## Test Student Numbers
- 221-1045 - Maria Santos
- 231-2078 - Sofia Torres (Probation)
- 241-3145 - Beatriz Navarro (Probation)
- 251-4012 - Stephanie Diaz

## Features Implemented
✅ Dynamic violation list from database
✅ Custom violation option
✅ Required location field
✅ Required description/remarks field
✅ Automatic offense counting
✅ Penalty auto-assignment based on offense count
✅ Full frontend-to-backend integration
✅ Input validation on both frontend and backend
