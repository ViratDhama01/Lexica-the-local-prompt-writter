@echo off
cd /d "%~dp0"

REM Check if venv matches the current OS (Windows requires Scripts, Unix has bin)
if exist "venv" (
    if not exist "venv\Scripts" (
        echo Detected incompatible venv (likely from Unix). Removing...
        rmdir /s /q venv
    )
)

REM Check if venv exists, if not create it
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate venv
call venv\Scripts\activate.bat

REM Install requirements
echo Installing requirements...
pip install -r requirements.txt

REM Run server
echo Starting server...
python main.py