from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.analysis_repository import AnalysisRepository
from app.repositories.resume_repository import ResumeRepository
from app.services.skill_matcher import match_skills, AVAILABLE_ROLES
from app.schemas.analysis import AnalyzeRequest, AnalysisResult, AnalysisHistoryItem
from app.models.user import User


def _parse_skills(skills_str: str) -> list[str]:
    """Convert comma-separated skills string back to a list."""
    if not skills_str:
        return []
    return [s.strip() for s in skills_str.split(",") if s.strip()]


class AnalysisService:
    def __init__(self, db: Session):
        self.repo = AnalysisRepository(db)
        self.resume_repo = ResumeRepository(db)

    def analyze(
        self, payload: AnalyzeRequest, current_user: User
    ) -> AnalysisResult:
        # Validate the requested role
        if payload.target_role not in AVAILABLE_ROLES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid role. Choose from: {', '.join(AVAILABLE_ROLES)}",
            )

        # Fetch the user's latest resume
        resume = self.resume_repo.get_resume_by_user(current_user.id)
        if not resume:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No resume found. Please upload your resume first.",
            )

        # Get extracted skills for this resume
        resume_skills = self.resume_repo.get_skills_by_resume(resume.id)

        # Run semantic skill matching
        result = match_skills(
            resume_skills=resume_skills,
            target_role=payload.target_role,
        )

        # Save result to database
        analysis = self.repo.save_analysis(
            user_id=current_user.id,
            resume_id=resume.id,
            target_role=payload.target_role,
            match_percentage=result["match_percentage"],
            matched_skills=result["matched_skills"],
            missing_skills=result["missing_skills"],
            resume_skills=result["resume_skills"],
        )

        return AnalysisResult(
            analysis_id=analysis.id,
            target_role=analysis.target_role,
            match_percentage=analysis.match_percentage,
            matched_skills=result["matched_skills"],
            missing_skills=result["missing_skills"],
            resume_skills=result["resume_skills"],
            created_at=analysis.created_at,
        )

    def get_latest(self, current_user: User) -> AnalysisResult:
        analysis = self.repo.get_latest_by_user(current_user.id)
        if not analysis:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No analysis found. Run your first skill gap analysis.",
            )
        return AnalysisResult(
            analysis_id=analysis.id,
            target_role=analysis.target_role,
            match_percentage=analysis.match_percentage,
            matched_skills=_parse_skills(analysis.matched_skills),
            missing_skills=_parse_skills(analysis.missing_skills),
            resume_skills=_parse_skills(analysis.resume_skills),
            created_at=analysis.created_at,
        )

    def get_history(self, current_user: User) -> list[AnalysisHistoryItem]:
        analyses = self.repo.get_history_by_user(current_user.id)
        return [
            AnalysisHistoryItem(
                analysis_id=a.id,
                target_role=a.target_role,
                match_percentage=a.match_percentage,
                created_at=a.created_at,
            )
            for a in analyses
        ]