from fastapi import APIRouter, HTTPException, Request
from json import JSONDecodeError
from pydantic import ValidationError

from app.schemas.quiz import QuizPayload
from app.services.quiz_service import generate_quiz

router = APIRouter()


def validation_errors(error: ValidationError) -> list[dict]:
    return [
        {"loc": list(item["loc"]), "msg": item["msg"], "type": item["type"]}
        for item in error.errors(include_input=False)
    ]


async def read_payload(request: Request):
    try:
        return await request.json()
    except (JSONDecodeError, UnicodeDecodeError):
        raise HTTPException(status_code=400, detail="Malformed JSON request body") from None


@router.post("/validate")
async def validate_quiz(request: Request) -> dict:
    payload = await read_payload(request)
    try:
        quiz = QuizPayload.model_validate(payload)
    except ValidationError as error:
        return {"valid": False, "errors": validation_errors(error)}
    return {"valid": True, "title": quiz.title, "question_count": len(quiz.data), "errors": []}


@router.post("/generate")
async def create_quiz(request: Request) -> dict:
    payload = await read_payload(request)
    try:
        quiz = QuizPayload.model_validate(payload)
    except ValidationError as error:
        raise HTTPException(status_code=422, detail={"message": "Quiz validation failed", "errors": validation_errors(error)}) from None
    return {"quiz": generate_quiz(quiz)}
