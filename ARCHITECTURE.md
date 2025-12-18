# System Architecture Diagram

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                     CSU VIOLATION SYSTEM ARCHITECTURE                ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌─────────────────────────────────────────────────────────────────────┐
│                          PRESENTATION LAYER                         │
│                         (React Frontend)                            │
│                       Port: 3000 (Development)                      │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
        ┌───────────▼────┐   ┌────▼────┐   ┌───▼──────────┐
        │   Scanner UI   │   │  Forms  │   │  Dashboard   │
        │  - QR Scanner  │   │  - Input│   │  - Stats     │
        │  - Camera View │   │  - Valid│   │  - Charts    │
        └────────┬───────┘   └────┬────┘   └───┬──────────┘
                 │                │             │
                 └────────────────┼─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │      API Service Layer     │
                    │   (src/services/api.ts)    │
                    │  - Type-safe requests      │
                    │  - Error handling          │
                    │  - Response parsing        │
                    └─────────────┬──────────────┘
                                  │
                         HTTP/REST API
                         (JSON Format)
                                  │
┌─────────────────────────────────▼───────────────────────────────────┐
│                        APPLICATION LAYER                            │
│                      (Laravel Backend API)                          │
│                     Port: 8000 (Development)                        │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
        ┌───────────▼────┐   ┌────▼────┐   ┌───▼──────────┐
        │ StudentControl │   │ Ticket  │   │  Violation   │
        │    - show()    │   │ Control │   │TypeController│
        │    - index()   │   │ - store()│  │   - index()  │
        └────────┬───────┘   └────┬────┘   └───┬──────────┘
                 │                │             │
                 └────────────────┼─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │       Model Layer          │
                    │  - Student                 │
                    │  - Ticket                  │
                    │  - Violation               │
                    │  - ViolationType           │
                    └─────────────┬──────────────┘
                                  │
┌─────────────────────────────────▼───────────────────────────────────┐
│                           DATA LAYER                                │
│                          MySQL Database                             │
│                         (final_IT110)                               │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
        ┌───────────▼────┐   ┌────▼────┐   ┌───▼──────────┐
        │   students     │   │ tickets │   │ violations   │
        │                │   │         │   │              │
        └────────────────┘   └─────────┘   └──────────────┘

═══════════════════════════════════════════════════════════════════════

                          DATA FLOW DIAGRAM
                     (Recording a Violation)

┌──────────┐
│   USER   │
└────┬─────┘
     │ 1. Clicks "Start QR Scan"
     ▼
┌─────────────────┐
│  QRScanner.tsx  │
│  (Camera)       │
└────┬────────────┘
     │ 2. Scans QR Code → Extracts Student ID
     ▼
┌─────────────────┐
│ ScannerPage.tsx │
│                 │───3. GET /api/students/{id}──┐
└────┬────────────┘                              │
     │ 4. Displays Student Info                  │
     │                                            ▼
     │ 5. User Fills Form              ┌──────────────────┐
     │                                  │  Laravel API     │
     │ 6. User Submits                  │  StudentController
     │                                  └────┬─────────────┘
     │                                       │ Queries DB
     ├──7. POST /api/tickets ──────────────►│
     │    (violation data)                   │
     │                                       ▼
     │                              ┌──────────────────┐
     │                              │  MySQL Database  │
     │                              │  - students      │
     │                              │  - tickets       │
     │                              │  - violations    │
     │◄─8. Success Response─────────┤                  │
     │    (ticket created)          └──────────────────┘
     │
     ▼ 9. Shows Success Screen
┌─────────────────┐
│ Success View    │
│ - Confirmation  │
│ - Options       │
└─────────────────┘

═══════════════════════════════════════════════════════════════════════

                      COMPONENT HIERARCHY

┌─────────────────────────────────────────────────────────────────────┐
│                            App.tsx                                  │
│                    (Main Application)                               │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
            ┌───────────────┼───────────────┐
            │               │               │
    ┌───────▼──────┐  ┌─────▼─────┐  ┌─────▼─────┐
    │  Dashboard   │  │  Scanner  │  │  Tickets  │
    │    Page      │  │   Page    │  │   Page    │
    └──────────────┘  └─────┬─────┘  └───────────┘
                            │
                    ┌───────┼────────┐
                    │       │        │
            ┌───────▼──┐  ┌─▼──────┐ │
            │QRScanner │  │Student │ │
            │Component │  │ Form   │ │
            └──────────┘  └────────┘ │
                                     │
                            ┌────────▼────────┐
                            │Violation Form   │
                            │  - Type Select  │
                            │  - Description  │
                            │  - Location     │
                            └─────────────────┘

═══════════════════════════════════════════════════════════════════════

                      API ENDPOINTS MAP

┌─────────────────────────────────────────────────────────────────────┐
│                        PUBLIC ENDPOINTS                             │
├─────────────────────────────────────────────────────────────────────┤
│  GET    /api/students/{student_number}                              │
│         → Fetch student details by ID                               │
│                                                                     │
│  GET    /api/violations                                             │
│         → Get all violation types                                   │
│                                                                     │
│  POST   /api/tickets                                                │
│         → Create new violation ticket                               │
│         Body: { student_id_number, violation_type_id, location,    │
│                 remarks, officer_id }                               │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    PROTECTED ENDPOINTS                              │
│                  (Requires: auth:sanctum)                           │
├─────────────────────────────────────────────────────────────────────┤
│  GET    /api/tickets                                                │
│         → List all tickets                                          │
│                                                                     │
│  GET    /api/tickets/{id}                                           │
│         → Get specific ticket                                       │
│                                                                     │
│  POST   /api/tickets/{id}/sanction                                  │
│         → Add sanction to ticket                                    │
│                                                                     │
│  GET    /api/dashboard/stats                                        │
│         → Get dashboard statistics                                  │
│                                                                     │
│  POST   /api/appeals                                                │
│         → Create appeal                                             │
│                                                                     │
│  PUT    /api/appeals/{id}/resolve                                   │
│         → Resolve appeal                                            │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

                    STATE MANAGEMENT FLOW

┌─────────────────────────────────────────────────────────────────────┐
│                      ScannerPage Component                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  STATE:                                                             │
│  ├─ step: 'scan' | 'form' | 'success'                              │
│  ├─ student: StudentData | null                                    │
│  ├─ violationTypes: ViolationType[]                                │
│  ├─ violationForm: ViolationForm                                   │
│  ├─ isScanning: boolean                                            │
│  ├─ isLoadingStudent: boolean                                      │
│  └─ isSubmitting: boolean                                          │
│                                                                     │
│  ACTIONS:                                                           │
│  ├─ handleScanSuccess(studentId)                                   │
│  ├─ fetchStudentData(studentId)                                    │
│  ├─ handleFormChange(field, value)                                 │
│  ├─ handleSubmitViolation()                                        │
│  └─ handleReset()                                                  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

                      FILE STRUCTURE

IT110/
│
├── 110 figma/                          # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── QRScanner.tsx          # Camera scanner
│   │   │   ├── ScannerPage.tsx        # Main scanner UI
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.ts                 # API service
│   │   ├── config/
│   │   │   └── api.ts                 # API config
│   │   └── types/
│   │       └── index.ts               # TypeScript types
│   ├── .env                           # Environment variables
│   └── vite.config.ts                 # Vite config + proxy
│
├── app/Http/Controllers/Api/          # Laravel Controllers
├── routes/api.php                     # API routes
├── config/cors.php                    # CORS config
│
└── Documentation/
    ├── INTEGRATION-GUIDE.md
    ├── QUICKSTART.md
    ├── TESTING-GUIDE.md
    └── THIS-SUMMARY.md

═══════════════════════════════════════════════════════════════════════

                    TECHNOLOGY STACK

┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                    │
├─────────────────────────────────────────────────────────────────────┤
│  React 18.3.1         - UI Framework                                │
│  TypeScript           - Type Safety                                 │
│  Vite 6.3.5          - Build Tool                                   │
│  html5-qrcode 2.3.8  - QR Scanner                                   │
│  Framer Motion       - Animations                                   │
│  Tailwind CSS        - Styling                                      │
│  Lucide React        - Icons                                        │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                         BACKEND                                     │
├─────────────────────────────────────────────────────────────────────┤
│  Laravel 11.x        - PHP Framework                                │
│  MySQL 8.0           - Database                                     │
│  Sanctum             - API Authentication                           │
│  Eloquent ORM        - Database ORM                                 │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                      COMMUNICATION                                  │
├─────────────────────────────────────────────────────────────────────┤
│  REST API            - Architecture                                 │
│  JSON                - Data Format                                  │
│  Fetch API           - HTTP Client                                  │
│  CORS                - Cross-Origin Requests                        │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════
```
