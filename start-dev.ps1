# CSU Violation System - Quick Start Script

# Get the script directory (project root)
$projectRoot = $PSScriptRoot
$frontendDir = Join-Path $projectRoot "110 figma"

# Function to check if port is in use
function Test-Port {
    param([int]$Port)
    $connection = Test-NetConnection -ComputerName localhost -Port $Port -WarningAction SilentlyContinue
    return $connection.TcpTestSucceeded
}

# Check if Laravel is already running
if (Test-Port -Port 8000) {
    Write-Host "✓ Laravel backend is already running on port 8000" -ForegroundColor Green
} else {
    Write-Host "→ Starting Laravel backend..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot'; php artisan serve"
    Start-Sleep -Seconds 3
    Write-Host "✓ Laravel backend started on http://127.0.0.1:8000" -ForegroundColor Green
}

# Check if React is already running
if (Test-Port -Port 3000) {
    Write-Host "✓ React frontend is already running on port 3000" -ForegroundColor Green
} else {
    Write-Host "→ Starting React frontend..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; npm run dev"
    Start-Sleep -Seconds 5
    Write-Host "✓ React frontend started on http://localhost:3000" -ForegroundColor Green
}

Write-Host "Servers started. Opening browser..."
Start-Process "http://localhost:8000"
