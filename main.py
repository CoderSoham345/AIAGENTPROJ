from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

# Top-level FastAPI application instance expected by Vercel
app = FastAPI(
    title="Soham's AI Portfolio Assistant API",
    description="FastAPI Backend for Soham's AI Portfolio Assistant",
    version="1.0.0"
)

# Configure CORS for cross-origin frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "Soham AI Portfolio Assistant",
        "version": "1.0.0"
    }

@app.get("/api/info")
def get_info():
    return {
        "developer": "Soham Gonbhare",
        "role": "AI Product Builder & ECS Student",
        "projects": ["RailGuard AI", "BrandGuard AI", "Weather App"],
        "skills": ["Python", "FastAPI", "OpenAI Agents SDK", "React", "Next.js", "Tailwind CSS"]
    }

@app.post("/chat")

@app.post("/api/chat")
def chat_endpoint(request: ChatRequest):
    message = request.message.strip()
    if not message:
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    
    lower = message.lower()
    
    if "project" in lower or "railguard" in lower or "brandguard" in lower or "weather" in lower:
        response_text = (
            "Here are Soham's featured projects:\n\n"
            "1. RailGuard AI: Autonomous railway safety inspection platform leveraging computer vision and LLMs.\n"
            "2. BrandGuard AI: Automated brand compliance validator for marketing imagery and PDF guidelines.\n"
            "3. Weather App: Weather forecasting intelligence with Google Maps integration and AQI metrics."
        )
    elif "skill" in lower or "tech" in lower or "stack" in lower:
        response_text = (
            "Soham's core technical stack includes:\n\n"
            "- Languages: Python, TypeScript, JavaScript\n"
            "- AI & ML: OpenAI Agents SDK, Gemini Models, Vision Algorithms\n"
            "- Frameworks: FastAPI, React 19, Next.js 15, Node.js, Express, Tailwind CSS\n"
            "- Tools: Git, GitHub, Docker, Vercel"
        )
    elif "resume" in lower or "education" in lower or "cv" in lower:
        response_text = (
            "Soham Gonbhare\n"
            "Education: B.E. Electronics and Computer Science Engineering\n"
            "Role: AI Product Builder & Full Stack Engineer\n"
            "Contact: sohamgonbhare13@gmail.com"
        )
    else:
        response_text = (
            f"Hello! I am Soham's AI Portfolio Assistant. "
            f"I received your query: '{message}'. How can I assist you with Soham's projects, skills, or resume today?"
        )
        
    return {"response": response_text}
