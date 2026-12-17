from sqlalchemy.orm import Session
from app.models.analysis import SkillAnalysis


class AnalysisRepository:
    def __init__(self, db: Session):
        self.db = db

    def save_analysis(
        self,
        user_id: int,
        resume_id: int,
        target_role: str,
        match_percentage: float,
        matched_skills: list[str],
        missing_skills: list[str],
        resume_skills: list[str],
    ) -> SkillAnalysis:
        analysis = SkillAnalysis(
            user_id=user_id,
            resume_id=resume_id,
            target_role=target_role,
            match_percentage=match_percentage,
            matched_skills=",".join(matched_skills),
            missing_skills=",".join(missing_skills),
            resume_skills=",".join(resume_skills),
        )
        self.db.add(analysis)
        self.db.commit()
        self.db.refresh(analysis)
        return analysis

    def get_latest_by_user(self, user_id: int) -> SkillAnalysis | None:
        return (
            self.db.query(SkillAnalysis)
            .filter(SkillAnalysis.user_id == user_id)
            .order_by(SkillAnalysis.created_at.desc())
            .first()
        )

    def get_history_by_user(self, user_id: int) -> list[SkillAnalysis]:
        return (
            self.db.query(SkillAnalysis)
            .filter(SkillAnalysis.user_id == user_id)
            .order_by(SkillAnalysis.created_at.desc())
            .limit(10)
            .all()
        )