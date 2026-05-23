import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from openai import OpenAI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

api_key = os.getenv("GROQ_API_KEY")

client = OpenAI(
    base_url="https://api.groq.com/openai/v1",
    api_key=api_key 
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisRequest(BaseModel):
    resume_text: str
    jd_text: str

@app.post("/analyze")
async def analyze_skills(data: AnalysisRequest):
    prompt = f"""
    Act as a Technical Interviewer. Compare the Resume and JD below.
    Resume: {data.resume_text}
    JD: {data.jd_text}
    
    Return ONLY a JSON object with:
    1. "missing_skills": List of skills in JD but not in Resume.
    2. "interview_questions": 3 technical questions to test the candidate.
    3. "learning_plan": A brief 7-day plan to bridge the gap.
    """
    try:
        response = client.chat.completions.create(
            model="llama3-8b-8192",
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"}
        )
        return response.choices[0].message.content
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
