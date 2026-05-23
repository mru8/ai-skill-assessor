# Catalyst AI Skill Agent 🚀
**AI-Powered Skill Assessment & Learning Plan Agent**

## 💡 The Problem
Resumes claim knowledge; they don't prove proficiency. This agent bridges the gap.

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, Tailwind-style CSS
- **Backend:** FastAPI (Python)
- **AI:** Groq Cloud (Llama 3 70B)
- **State Management:** React Hooks

## ⚙️ How it Works (Scoring Logic)
1. **Extraction:** Uses Semantic Analysis to compare JD requirements against Resume experience.
2. **Gap Analysis:** Identifies missing technical and soft skills.
3. **Adaptive Assessment:** Generates dynamic interview questions based on identified gaps.
4. **Learning Path:** Curates a 7-day sprint plan with time estimates.

## 🚀 Setup
1. Clone repo
2. `pip install -r requirements.txt` (Backend)
3. `npm install` (Frontend)
4. Add `.env` with `GROQ_API_KEY`