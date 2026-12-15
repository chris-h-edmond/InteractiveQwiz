from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    api_cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000"
    max_request_bytes: int = 1_048_576

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.api_cors_origins.split(",") if origin.strip()]


settings = Settings()
