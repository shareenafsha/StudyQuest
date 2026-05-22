@echo off
REM StudyQuest - Quick Start Script
REM Run this to start both backend and frontend

echo ================================
echo     StudyQuest - Quick Start
echo ================================
echo.

REM Check if MongoDB is running
echo Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo ✓ MongoDB is running
) else (
    echo ! MongoDB not detected
    echo  Please start MongoDB first:
    echo  - On Windows: mongod.exe
    echo  - On macOS: brew services start mongodb-community
    echo  - On Linux: sudo systemctl start mongod
    echo.
)

REM Check environment files
echo.
echo Checking environment files...
if exist "backend\.env" (
    echo ✓ backend\.env exists
) else (
    echo ! backend\.env not found
    echo  Creating template...
    (
        echo # Server Config
        echo PORT=5000
        echo NODE_ENV=development
        echo.
        echo # Database
        echo MONGODB_URI=mongodb://localhost:27017/studyquest
        echo.
        echo # JWT
        echo JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345678
        echo JWT_EXPIRE=7d
        echo.
        echo # Groq API
        echo GROQ_API_KEY=your_groq_api_key_here
        echo.
        echo # File Upload
        echo MAX_FILE_SIZE=10485760
        echo.
        echo # Frontend URL
        echo FRONTEND_URL=http://localhost:5173
    ) > backend\.env
    echo  ✓ Created backend\.env - UPDATE WITH YOUR KEYS!
)

REM Start backend in new terminal
echo.
echo Starting backend server...
start cmd /k "cd backend && npm install && npm start"
echo ✓ Backend starting on http://localhost:5000

REM Start frontend in new terminal
echo.
echo Starting frontend dev server...
timeout /t 3 /nobreak
start cmd /k "npm install && npm run dev"
echo ✓ Frontend starting on http://localhost:5173

echo.
echo ================================
echo     Servers Starting...
echo ================================
echo.
echo 🌐 Frontend: http://localhost:5173
echo 🔌 Backend:  http://localhost:5000
echo 🏠 MongoDB:  localhost:27017
echo.
echo 📚 Documentation:
echo  - SETUP_GUIDE.md - Complete setup instructions
echo  - INTEGRATION_CHECKLIST.md - Integration guide
echo.
echo Ready to develop!
echo.
pause
