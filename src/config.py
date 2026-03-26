import os
from dotenv import load_dotenv
from pydantic import BaseModel

load_dotenv(override=True)

class Config(BaseModel):
    gemini_api_key: str = os.getenv("GEMINI_API_KEY", "")
    default_model: str = os.getenv("DEFAULT_MODEL", "gemini-2.5-flash")
    analysis_model: str = os.getenv("ANALYSIS_MODEL", "gemini-2.5-flash")
    coding_model: str = os.getenv("CODING_MODEL", "gemini-2.5-flash")
    chunk_size: int = int(os.getenv("CHUNK_SIZE", "1000"))
    chunk_overlap: int = int(os.getenv("CHUNK_OVERLAP", "200"))

config = Config()
