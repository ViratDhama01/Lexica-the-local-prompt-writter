$ErrorActionPreference = "Stop"

# Check for required tools in PATH
Write-Host "Checking tools..."
try {
    python --version
    $PYTHON_EXE = "python"
} catch {
    Write-Host "Python not found in PATH. Please install Python and add to PATH."
    exit 1
}

try {
    node --version
    npm --version
} catch {
    Write-Host "Node.js/npm not found in PATH. Please install Node.js."
    exit 1
}

try {
    ollama --version
} catch {
    Write-Host "Ollama not found in PATH. Please install Ollama from https://ollama.ai"
    exit 1
}

# 1. Start Ollama
Write-Host "Starting Ollama..."
Start-Process -FilePath "ollama" -ArgumentList "serve" -WindowStyle Hidden
# ollama pull gemma3:4b 

# 2. Setup Backend
Write-Host "Setting up Backend..."
Set-Location ".\backend"
$env:PYTHONPATH = "$PWD\libs;$PWD"

Write-Host "Starting Backend in new window..."
Start-Process -FilePath python -ArgumentList "-m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

# 3. Setup Frontend
Write-Host "Setting up Frontend..."
$FRONTEND_PATH = "$PSScriptRoot\frontend"

if (-not (Test-Path "$FRONTEND_PATH\node_modules")) {
    Write-Host "Installing dependencies..."
    Push-Location $FRONTEND_PATH
    npm install
    Pop-Location
}

Write-Host "Starting Frontend in new window..."
Start-Process -FilePath "cmd.exe" -ArgumentList "/k cd /d ""$FRONTEND_PATH"" && npm start"
