import requests
import json

try:
    response = requests.post(
        "http://localhost:8000/generate",
        json={"raw_prompt": "make me a logo"},
        headers={"Content-Type": "application/json"}
    )
    print(f"Status Code: {response.status_code}")
    print(f"Response Body: {response.text}")
except Exception as e:
    print(f"Error: {e}")
