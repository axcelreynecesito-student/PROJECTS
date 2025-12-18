<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Mail;

// React Frontend - Serve from Laravel public folder via Blade
Route::get('/', function () {
    return view('app');
});

Route::get('/scanner', function () {
    return view('scanner');
})->name('scanner');

Route::get('/scanner-test', function () {
    return view('scanner-test');
})->name('scanner.test');

// Simple email test route (no queue)
Route::get('/test-email-simple', function () {
    try {
        Mail::raw('This is a DIRECT test email from Laravel CSU System. If you receive this, your SMTP is working perfectly!', function ($message) {
            $message->to('wlakoyros@gmail.com')
                    ->subject('✅ Direct Test Email - Laravel Working!');
        });
        return '<h1>✅ Email Sent Successfully!</h1><p>Check your inbox: wlakoyros@gmail.com</p><p>If not there, check SPAM folder.</p>';
    } catch (\Exception $e) {
        return '<h1>❌ Error</h1><p>' . $e->getMessage() . '</p>';
    }
});
