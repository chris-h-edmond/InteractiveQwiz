from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.api.routes import health, quizzes
from app.core.config import settings
from app.core.request_size import RequestSizeLimitMiddleware

app = FastAPI(title="Forma Quiz API", version="1.0.0")
app.add_middleware(RequestSizeLimitMiddleware, max_bytes=settings.max_request_bytes)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.exception_handler(RequestValidationError)
async def malformed_request_handler(_request: Request, _error: RequestValidationError):
    return JSONResponse(status_code=400, content={"detail": "Malformed JSON request body"})


@app.exception_handler(StarletteHTTPException)
async def http_error_handler(_request: Request, error: StarletteHTTPException):
    detail = error.detail if isinstance(error.detail, str) else "Request could not be processed"
    return JSONResponse(status_code=error.status_code, content={"detail": detail}, headers=error.headers)


app.include_router(health.router, prefix="/api")
app.include_router(quizzes.router, prefix="/api/quizzes")
