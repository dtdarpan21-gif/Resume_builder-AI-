Write-Host "Fixing Next.js startup issues..." -ForegroundColor Green

# Kill processes on port 3000
Write-Host "Killing processes on port 3000..." -ForegroundColor Yellow
try {
    $processes = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess
    foreach ($pid in $processes) {
        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    }
} catch {
    Write-Host "No processes found on port 3000" -ForegroundColor Gray
}

# Kill Node.js processes
Write-Host "Killing Node.js processes..." -ForegroundColor Yellow
Get-Process -Name "node", "npm", "pnpm" -ErrorAction SilentlyContinue | Stop-Process -Force

# Remove .next folder
Write-Host "Removing .next folder..." -ForegroundColor Yellow
if (Test-Path ".next") {
    Remove-Item -Recurse -Force ".next"
    Write-Host ".next folder removed" -ForegroundColor Green
}

# Remove pnpm-lock.yaml
Write-Host "Removing pnpm-lock.yaml..." -ForegroundColor Yellow
if (Test-Path "pnpm-lock.yaml") {
    Remove-Item "pnpm-lock.yaml"
    Write-Host "pnpm-lock.yaml removed" -ForegroundColor Green
}

# Clear npm cache
Write-Host "Clearing npm cache..." -ForegroundColor Yellow
npm cache clean --force

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host "Cleanup complete! Starting development server..." -ForegroundColor Green
npm run dev