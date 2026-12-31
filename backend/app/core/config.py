from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = 'postgresql://postgres:password@localhost:5432/postgres'
    supabase_url: str = ''
    supabase_anon_key: str = ''
    jwt_secret: str = ''

    model_config = SettingsConfigDict(env_file='.env', extra='ignore')


settings = Settings()
