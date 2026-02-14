#!/bin/bash

# Bio-Cultural Seed Vault - Quick Setup Script
# This script helps set up the development environment

echo "🌾 Bio-Cultural Seed Vault - Setup Script"
echo "=========================================="
echo ""

# Check prerequisites
echo "Checking prerequisites..."

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.9+"
    exit 1
fi
echo "✅ Python 3 found: $(python3 --version)"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi
echo "✅ Node.js found: $(node --version)"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm"
    exit 1
fi
echo "✅ npm found: $(npm --version)"

echo ""
echo "All prerequisites met!"
echo ""

# Setup backend
echo "Setting up backend..."
cd backend

# Create virtual environment
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Create .env if not exists
if [ ! -f ".env" ]; then
    echo "Creating backend .env file..."
    cp .env.example .env
    echo "⚠️  Please update backend/.env with your Supabase credentials"
fi

cd ..

# Setup frontend
echo ""
echo "Setting up frontend..."
cd frontend

# Install dependencies
echo "Installing Node.js dependencies..."
npm install

# Create .env if not exists
if [ ! -f ".env" ]; then
    echo "Creating frontend .env file..."
    cp .env.example .env
    echo "⚠️  Please update frontend/.env with your API URL and contract address"
fi

cd ..

# Setup data
echo ""
echo "Setting up data directory..."
cd data

# Create .env if not exists
if [ ! -f ".env" ]; then
    echo "Creating data .env file..."
    echo "SUPABASE_URL=your_supabase_url" > .env
    echo "SUPABASE_KEY=your_supabase_key" >> .env
    echo "⚠️  Please update data/.env with your Supabase credentials"
fi

cd ..

echo ""
echo "=========================================="
echo "✅ Setup complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Update environment variables:"
echo "   - backend/.env (Supabase credentials)"
echo "   - frontend/.env (API URL and contract address)"
echo "   - data/.env (Supabase credentials)"
echo ""
echo "2. Load sample data:"
echo "   cd data"
echo "   python load_data.py"
echo ""
echo "3. Start backend (in one terminal):"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python -m uvicorn main:app --reload"
echo ""
echo "4. Start frontend (in another terminal):"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "5. Open http://localhost:5173 in your browser"
echo ""
echo "For detailed instructions, see QUICKSTART.md"
echo ""
