@echo off
REM Bio-Cultural Seed Vault - Quick Setup Script for Windows
REM This script helps set up the development environment

echo 🌾 Bio-Cultural Seed Vault - Setup Script
echo ==========================================
echo.

REM Check prerequisites
echo Checking prerequisites...

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.9+
    exit /b 1
)
echo ✅ Python found

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+
    exit /b 1
)
echo ✅ Node.js found

REM Check npm
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed. Please install npm
    exit /b 1
)
echo ✅ npm found

echo.
echo All prerequisites met!
echo.

REM Setup backend
echo Setting up backend...
cd backend

REM Create virtual environment
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Create .env if not exists
if not exist ".env" (
    echo Creating backend .env file...
    copy .env.example .env
    echo ⚠️  Please update backend\.env with your Supabase credentials
)

cd ..

REM Setup frontend
echo.
echo Setting up frontend...
cd frontend

REM Install dependencies
echo Installing Node.js dependencies...
call npm install

REM Create .env if not exists
if not exist ".env" (
    echo Creating frontend .env file...
    copy .env.example .env
    echo ⚠️  Please update frontend\.env with your API URL and contract address
)

cd ..

REM Setup data
echo.
echo Setting up data directory...
cd data

REM Create .env if not exists
if not exist ".env" (
    echo Creating data .env file...
    echo SUPABASE_URL=your_supabase_url > .env
    echo SUPABASE_KEY=your_supabase_key >> .env
    echo ⚠️  Please update data\.env with your Supabase credentials
)

cd ..

echo.
echo ==========================================
echo ✅ Setup complete!
echo ==========================================
echo.
echo Next steps:
echo.
echo 1. Update environment variables:
echo    - backend\.env (Supabase credentials)
echo    - frontend\.env (API URL and contract address)
echo    - data\.env (Supabase credentials)
echo.
echo 2. Load sample data:
echo    cd data
echo    python load_data.py
echo.
echo 3. Start backend (in one terminal):
echo    cd backend
echo    venv\Scripts\activate
echo    python -m uvicorn main:app --reload
echo.
echo 4. Start frontend (in another terminal):
echo    cd frontend
echo    npm run dev
echo.
echo 5. Open http://localhost:5173 in your browser
echo.
echo For detailed instructions, see QUICKSTART.md
echo.
pause
