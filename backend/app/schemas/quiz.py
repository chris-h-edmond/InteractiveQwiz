from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


class QuizOption(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=False, strict=True)
    text: str = Field(min_length=1)
    explanation: str = ""

    @field_validator("text")
    @classmethod
    def text_must_have_content(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("must contain non-whitespace text")
        return value


class QuizQuestion(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=False, strict=True)

    question: str = Field(min_length=1)
    options: list[QuizOption] = Field(min_length=2)
    correct_answer: str = Field(min_length=1)

    @field_validator("question", "correct_answer")
    @classmethod
    def require_non_whitespace(cls, value):
        if not value.strip():
            raise ValueError("must contain non-whitespace text")
        return value

    @model_validator(mode="before")
    @classmethod
    def normalize_legacy_options(cls, value):
        if isinstance(value, dict) and isinstance(value.get("options"), list):
            value = dict(value)
            value["options"] = [{"text": item, "explanation": ""} if isinstance(item, str) else item for item in value["options"]]
        return value

    @model_validator(mode="after")
    def validate_options_and_answer(self):
        texts = [option.text for option in self.options]
        if len(set(texts)) != len(self.options):
            raise ValueError("options must be unique")
        if texts.count(self.correct_answer) != 1:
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
