from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel
import ollama
from fastapi.middleware.cors import CORSMiddleware
import os
import pytesseract
from PIL import Image
import io
import pdfplumber

app = FastAPI(title="Lexica Backend", version="1.0.0")

# Allow CORS for local frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methodsµ
    allow_headers=["*"],  # Allows all headers
)

class PromptRequest(BaseModel):
    raw_prompt: str
    model: str = "gemma3:4b"

@app.get("/")
async def root():
    return {"status": "ok", "message": "Lexica Backend is running"}

@app.post("/generate")
async def generate_prompt(request: PromptRequest):
    if not request.raw_prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt cannot be empty")

    try:
        system_prompt = (
            "You are an Expert Prompt Engineer. Rewrite the user's raw prompt "
            "into a highly optimized, professional prompt using the 6-step framework: "
            "1. Context, 2. Task, 3. Persona, 4. Format, 5. Example, 6. Tone. "
            "Output ONLY the rewritten prompt, no additional text, explanations, or formatting."
        )
        
        # Check if Ollama is reachable (optional, handled by try/except below but good for debugging)
        # For now, we rely on the generic try/except to catch connection refsued.
        
        response = ollama.chat(model=request.model, messages=[
            {
                'role': 'system',
                'content': system_prompt,
            },
            {
                'role': 'user',
                'content': request.raw_prompt,
            },
        ])
        
        if 'message' not in response or 'content' not in response['message']:
            raise ValueError("Invalid response format from Ollama")

        return {"optimized_prompt": response['message']['content']}
    
    except ConnectionError:
        raise HTTPException(status_code=503, detail="Ollama service is not reachable. Is it running?")
    except Exception as e:
        print(f"Error generating prompt: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        if file.filename.lower().endswith('.pdf'):
            with pdfplumber.open(io.BytesIO(contents)) as pdf:
                text = ""
                for page in pdf.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
            text = text.strip()
        else:
            image = Image.open(io.BytesIO(contents))
            text = pytesseract.image_to_string(image)
        return {"extracted_text": text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Text extraction failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
