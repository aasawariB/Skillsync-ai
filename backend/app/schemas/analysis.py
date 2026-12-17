from pydantic import BaseModel
from datetime import datetime


class AnalyzeRequest(BaseModel):
    target_role: str


class AnalysisResult(BaseModel):
    analysis_id: int
    target_role: str
    match_percentage: float
    matched_skills: list[str]
    missing_skills: list[str]
    resume_skills: list[str]
    created_at: datetime

    model_config = {"from_attributes": True}


class AnalysisHistoryItem(BaseModel):
    analysis_id: int
    target_role: str
    match_percentage: float
    created_at: datetime

    model_config = {"from_attributes": True}