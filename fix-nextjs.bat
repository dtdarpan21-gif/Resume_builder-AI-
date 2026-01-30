@echo off
echo Fixing Next.js startup issues...

REM Kill processes on port 3000
echo Killing processes on port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000') do (
    taskkill /f /pid %%a >nul 2>&1
)

REM Kill all Node.js processes
echo Killing Node.js processes...
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im npm.exe >nul 2>&1
taskkill /f /im pnpm.exe >nul 2>&1

REM Remove corrupted .next folder
echo Removing .next folder...
if exist ".next" (
    rmdir /s /q ".next"
    echo .next folder removed
)

REM Remove pnpm-lock.yaml to ensure npm is used
echo Removing pnpm-lock.yaml...
if exist "pnpm-lock.yaml" (
    del "pnpm-lock.yaml"
    echo pnpm-lock.yaml removed
)

REM Clear npm cache
echo Clearing npm cache...
npm cache clean --force

REM Install dependencies with npm
echo Installing dependencies...
npm install

echo Cleanup complete! Starting development server...
npm run dev