from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


class QuizQuestion(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=False, strict=True)

    question: str = Field(min_length=1)
    options: list[str] = Field(min_length=2)
    correct_answer: str = Field(min_length=1)

    @field_validator("question", "options", "correct_answer")
    @classmethod
    def require_non_whitespace(cls, value):
        values = value if isinstance(value, list) else [value]
        if any(not item.strip() for item in values):
            raise ValueError("must contain non-whitespace text")
        return value

    @model_validator(mode="after")
    def validate_options_and_answer(self):
        if len(set(self.options)) != len(self.options):
            raise ValueError("options must be unique")
        if self.options.count(self.correct_answer) != 1:
            raise ValueError("correct_answer must match exactly one option")
        return self


class QuizPayload(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=False, strict=True)

    title: str = Field(min_length=1)
    set_type: Literal["quiz"]
    data: list[QuizQuestion] = Field(min_length=1)

    @field_validator("title")
    @classmethod
    def title_must_have_text(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("title must contain non-whitespace text")
        return value
