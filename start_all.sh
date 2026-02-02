#!/bin/bash
set -m

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Starting Lexica Setup & Launch ===${NC}"

# Function to check command availability
check_command() {
    if ! command -v "$1" &> /dev/null; then
        echo -e "${RED}Error: $1 could not be found. Please install it.${NC}"
        exit 1
    fi
}

# 1. Check tools
echo -e "${GREEN}[1/4] Checking environment...${NC}"
check_command python3
check_command node
check_command npm
check_command ollama

# 2. Check/Start Ollama
echo -e "${GREEN}[2/4] Checking Ollama...${NC}"
if ! pgrep -x "ollama" > /dev/null; then
    echo "Starting Ollama..."
    ollama serve &
    OLLAMA_PID=$!
    # Give it a moment to start
    sleep 5
else
    echo "Ollama is already running."
fi

# 3. Setup Backend
echo -e "${GREEN}[3/4] Setting up Backend...${NC}"
cd backend || exit

# Create venv if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Use explicit paths to ensure we use the venv
VENV_PYTHON="./venv/bin/python"
VENV_PIP="./venv/bin/pip"

# Install requirements
if [ -f "requirements.txt" ]; then
    echo "Installing backend requirements..."
    $VENV_PIP install -r requirements.txt
fi

# Start Backend in background
echo "Starting Backend server..."
$VENV_PYTHON main.py &
BACKEND_PID=$!
cd ..

# 4. Setup Frontend
echo -e "${GREEN}[4/4] Setting up Frontend...${NC}"
cd frontend || exit

# Install dependencies if node_modules missing
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

# Start Frontend
echo "Starting Frontend..."
npm start &
FRONTEND_PID=$!

cd ..

echo -e "${BLUE}=== All services started! ===${NC}"
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Press CTRL+C to stop all."

# Trap to kill processes on exit
trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM

wait
