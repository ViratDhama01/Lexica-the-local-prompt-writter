#!/bin/bash
cd "$(dirname "$0")"

# Check if venv matches the current OS (Mac requires bin, Windows has Scripts)
if [ -d "venv" ] && [ ! -d "venv/bin" ]; then
    echo "Detected incompatible venv (likely from Windows). Removing..."
    rm -rf venv
fi

# Check if venv exists, if not create it
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate venv
source venv/bin/activate

# Install requirements
echo "Installing requirements..."
pip install -r requirements.txt

# Run server
echo "Starting server..."
python main.py
