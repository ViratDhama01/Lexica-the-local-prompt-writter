# Prompt Optimizer

A modern web application that uses AI to optimize and professionalize your prompts using a structured 6-step framework.

## Features

- **AI-Powered Optimization**: Uses Ollama with Gemma 3 4B (`gemma3:4b`) model to transform raw prompts into professional ones
- **Modern UI**: Animated React frontend with glassmorphism design
- **Cross-Platform**: Works on Windows, macOS, and Linux
- **FastAPI Backend**: Robust Python backend with CORS support

## Prerequisites

### For All Platforms
- Python 3.8+
- Node.js 16+
- Ollama

### Windows Installation
1. **Python**: Download from [python.org](https://python.org) and add to PATH
2. **Node.js**: Download from [nodejs.org](https://nodejs.org)
3. **Ollama**: Download from [ollama.ai](https://ollama.ai) and install

### macOS/Linux Installation
1. **Python**: Usually pre-installed, or install via package manager
2. **Node.js**: Install via Homebrew (macOS) or package manager
3. **Ollama**: Follow installation guide at [ollama.ai](https://ollama.ai)

## Setup

### 1. Clone/Download the Project
Extract the project files to your desired location.

### 2. Install Ollama Model
```bash
ollama pull gemma3:4b
```

### 3. Backend Setup
#### Windows
```cmd
cd backend
run_backend.bat
```

#### macOS/Linux
```bash
cd backend
./run_backend.sh
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 5. Alternative: Run Everything at Once (Windows)
Use the provided PowerShell script:
```powershell
.\start_all.ps1
```
*Note: You may need to edit the script to match your installed paths for Python, Node.js, and Ollama.*

## Usage

1. Open your browser to `http://localhost:3000`
2. Enter your raw prompt in the textarea
3. Click "Optimize Prompt"
4. View the professionally optimized prompt below

## API

The backend provides a REST API:

- **POST** `/generate`
  - Body: `{"raw_prompt": "your prompt here"}`
  - Response: `{"optimized_prompt": "optimized prompt"}`

## Architecture

- **Backend**: FastAPI with Ollama integration
- **Frontend**: React with Framer Motion animations
- **AI Model**: Gemma 3 4B (`gemma3:4b`) via Ollama

## Troubleshooting

### Backend Issues
- Ensure Ollama is running: `ollama serve`
- Check if model is downloaded: `ollama list`
- Verify Python virtual environment is activated

### Frontend Issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version`

### Windows Specific
- Run PowerShell as Administrator for setup scripts
- Ensure Python is added to PATH
- Use `run_backend.bat` instead of `.sh` script