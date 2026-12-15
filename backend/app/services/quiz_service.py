from app.schemas.quiz import QuizPayload


def generate_quiz(quiz: QuizPayload) -> dict:
    """Return a normalized representation that the quiz client can initialize."""
    return quiz.model_dump()
