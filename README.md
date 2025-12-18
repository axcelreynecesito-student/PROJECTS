# CSU Security Scanner - Laravel Backend + React Frontend

A comprehensive violation ticketing system for Cagayan State University with QR code scanning capabilities.

## Prerequisites

- PHP 8.2+ 
- Composer
- Node.js & npm
- MySQL/MariaDB database

## Installation

1. **Install PHP dependencies:**
   ```bash
   composer install
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Environment setup:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configure database in `.env`:**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=your_database_name
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

5. **Run migrations and seeders:**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

## Running the Project

### 🚀 Easiest Way: Single Command (Recommended)

**Run everything with one command:**
```bash
composer run dev
```

This automatically starts:
- ✅ Laravel server (`http://localhost:8000`)
- ✅ Vite dev server (hot reload for React)
- ✅ Queue worker (for background jobs)

**Access the scanner at:** `http://localhost:8000/scanner`

---

### Alternative: Run Separately (Two Terminals)

#### Terminal 1: Laravel Backend
```bash
php artisan serve
```
Starts Laravel on `http://localhost:8000`

#### Terminal 2: Vite Dev Server (Frontend)
```bash
npm run dev
```
Starts Vite dev server with hot module replacement

**Access the scanner at:** `http://localhost:8000/scanner`

---

### Production Mode

1. **Build the frontend:**
   ```bash
   npm run build
   ```

2. **Start Laravel:**
   ```bash
   php artisan serve
   ```

**Access the scanner at:** `http://localhost:8000/scanner`

## Available Routes

- **Scanner App:** `http://localhost:8000/scanner`
- **API Base URL:** `http://localhost:8000/api`

## API Endpoints

- `GET /api/students/{student_number}` - Get student by ID
- `GET /api/violations` - Get all violation types
- `POST /api/tickets` - Create a violation ticket
- `POST /api/login` - Authenticate user

## Database Seeders

The project includes seeders that create:
- 10 Colleges
- 10 Users (Guards/Admins)
- 10 Students (with IDs like 231-xxxx, 220-xxxx, etc.)
- 10 Violation Types
- 10 Tickets
- 10 Sanctions
- 10 Appeals

To re-seed the database:
```bash
php artisan migrate:fresh --seed
```

## Creating Test Students

You can create test students with specific IDs:
```bash
php artisan student:create-test "23-0042"
```

## Troubleshooting

**Scanner shows blank page:**
- Make sure `npm run dev` is running
- Check browser console for errors
- Ensure Laravel server is running

**API returns HTML instead of JSON:**
- Clear caches: `php artisan route:clear && php artisan config:clear`
- Check exception handlers in `bootstrap/app.php`

**Assets not loading:**
- Run `npm run build` for production
- Or ensure `npm run dev` is running for development
