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

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_API_URL` in `frontend/.env.local` to the API origin if it is hosted elsewhere. The API must be available to validate and generate a quiz.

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
