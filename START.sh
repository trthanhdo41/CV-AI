#!/bin/bash

echo "=========================================="
echo "CV Builder AI - Starting Application"
echo "=========================================="
echo ""

# Check MySQL
if ! command -v mysql &> /dev/null; then
    echo "ERROR: MySQL not installed. Please install MySQL first!"
    exit 1
fi

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python3 not installed. Please install Python3 first!"
    exit 1
fi

# Check Node
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js not installed. Please install Node.js first!"
    exit 1
fi

# Create database (only if not exists)
echo "[1/4] Setting up database..."
if ! mysql -u root cv_builder -e "SELECT 1 FROM templates LIMIT 1" &>/dev/null; then
    echo "Initializing database..."
    mysql -u root < cv-builder-backend/database.sql 2>/dev/null
else
    echo "Database already initialized"
fi

# Install Backend dependencies
echo "[2/4] Installing backend dependencies..."
cd cv-builder-backend
pip3 install --break-system-packages -q -r requirements.txt 2>/dev/null || pip3 install -q -r requirements.txt
cd ..

# Install Frontend dependencies
echo "[3/4] Installing frontend dependencies..."
cd cv-builder-frontend
npm install --silent 2>/dev/null
cd ..

# Start Backend
echo "[4/4] Starting services..."
echo ""
echo "Starting Backend (port 5001)..."
cd cv-builder-backend
python3 app.py &
BACKEND_PID=$!
cd ..

sleep 3

# Start Frontend
echo "Starting Frontend (port 8080)..."
cd cv-builder-frontend
npm run dev &
FRONTEND_PID=$!
cd ..

sleep 2

echo ""
echo "=========================================="
echo "CV Builder AI - Ready!"
echo "=========================================="
echo ""
echo "Frontend: http://localhost:8080"
echo "Backend:  http://localhost:5001"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Cleanup on exit
trap "echo ''; echo 'Stopping services...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" EXIT INT TERM

# Wait for processes
wait
