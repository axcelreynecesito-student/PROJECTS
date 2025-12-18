<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\StudentController;
use App\Http\Controllers\Api\TicketController;
use App\Http\Controllers\Api\ViolationTypeController;
use App\Http\Controllers\Api\SanctionController;
use App\Http\Controllers\Api\AppealController;
use App\Http\Controllers\Api\CollegeController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Authentication
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
});

// Legacy/Direct Login support if needed (optional, keeping clean)
// Route::post('/login', [AuthController::class, 'login']); 

// Public routes (for scanner initial access)
Route::get('/students/{student_number}', [StudentController::class, 'show']);
Route::get('/violations', [ViolationTypeController::class, 'index']); // Legacy path for violation types?
Route::get('/violation-types', [ViolationTypeController::class, 'index']); // Correct path

// Ticket creation (temporarily public for scanner - add auth later)
Route::post('/tickets', [TicketController::class, 'store']);

// Dashboard Stats & Data (Public for development)
Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
Route::get('/tickets', [TicketController::class, 'index']);
Route::get('/tickets/{id}', [TicketController::class, 'show']);
Route::get('/students', [StudentController::class, 'index']);
Route::get('/colleges', [CollegeController::class, 'index']);
Route::get('/users', [UserController::class, 'index']);
Route::get('/appeals', [AppealController::class, 'index']);
Route::get('/sanctions', [SanctionController::class, 'index']);

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    // OSAS Actions
    Route::post('/tickets/{id}/sanction', [SanctionController::class, 'store']);
    Route::post('/appeals', [AppealController::class, 'store']);
    Route::put('/appeals/{id}/resolve', [AppealController::class, 'resolve']);
});