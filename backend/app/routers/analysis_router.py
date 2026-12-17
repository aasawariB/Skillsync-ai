from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import User
from app.schemas.analysis import AnalyzeRequest, AnalysisResult, AnalysisHistoryItem
from app.services.analysis_service import AnalysisService

router = APIRouter()


@router.post("/analyze", response_model=AnalysisResult, status_code=201)
def analyze(
    payload: AnalyzeRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return AnalysisService(db).analyze(payload, current_user)


@router.get("/latest", response_model=AnalysisResult)
def get_latest(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return AnalysisService(db).get_latest(current_user)


@router.get("/history", response_model=list[AnalysisHistoryItem])
def get_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return AnalysisService(db).get_history(current_user)