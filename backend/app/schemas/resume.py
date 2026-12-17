from pydantic import BaseModel
from datetime import datetime


class ResumeUploadResponse(BaseModel):
    resume_id: int
    filename: str
    extracted_skills: list[str]
    skill_count: int
    message: str


class ResumeResponse(BaseModel):
    id: int
    filename: str
    extracted_skills: list[str]
    created_at: datetime

    model_config = {"from_attributes": True}