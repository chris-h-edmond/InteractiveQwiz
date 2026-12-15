# InteractiveQwizer

Turn a small, well-defined JSON contract into a polished interactive quiz. The Next.js frontend lives in `frontend/`; the independent FastAPI service lives in `backend/`. No sign-in, storage, or AI integration is included.

## Run locally

### API

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```

The API exposes `GET /api/health`, `POST /api/quizzes/validate`, and `POST /api/quizzes/generate`. Validation accepts the quiz object directly. Invalid quiz content returns `valid: false` and readable field errors; malformed JSON receives HTTP 400. Request bodies are limited to 1 MB. CORS origins and the size limit can be configured through `backend/.env`.

### Web app

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Quiz validation and generation in the current frontend are handled locally; it does not call the API service.

## Deploy on Vercel

The root `vercel.json` configures `frontend/` and `backend/` as services in one Vercel project. The frontend receives all paths except `/api/*`; those paths are routed to FastAPI, whose endpoints already use the `/api` prefix. The API is public at `/api/health`, `/api/quizzes/validate`, and `/api/quizzes/generate`.

The services do not currently call each other, so no internal service binding is configured. When deploying, set the Vercel project root to the repository root so it can read `vercel.json`.

## Quiz JSON contract

```json
{
  "title": "Basic English Grammar Quiz",
  "set_type": "quiz",
  "data": [
    {
      "question": "Which of the following is a noun?",
      "options": ["Quickly", "Beautiful", "Teacher", "Running"],
      "correct_answer": "Teacher"
    }
  ]
}
```

The schema rejects extra keys, blank text, fewer than two choices, duplicate choices, unknown set types, and answers that do not exactly match an option. The frontend offers an editor, live structural checks, a sample quiz, a preview, one-question-at-a-time play with locked answers and feedback, progress, and a question-by-question results review.
