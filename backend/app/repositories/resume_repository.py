from sqlalchemy.orm import Session
from app.models.resume import Resume, ExtractedSkill


class ResumeRepository:
    def __init__(self, db: Session):
        self.db = db

    def create_resume(
        self,
        user_id: int,
        filename: str,
        file_path: str,
        raw_text: str,
    ) -> Resume:
        resume = Resume(
            user_id=user_id,
            filename=filename,
            file_path=file_path,
            raw_text=raw_text,
        )
        self.db.add(resume)
        self.db.commit()
        self.db.refresh(resume)
        return resume

    def save_skills(self, resume_id: int, skills: list[str]) -> None:
        for skill in skills:
            extracted = ExtractedSkill(resume_id=resume_id, skill_name=skill)
            self.db.add(extracted)
        self.db.commit()

    def get_resume_by_user(self, user_id: int) -> Resume | None:
        return (
            self.db.query(Resume)
            .filter(Resume.user_id == user_id)
            .order_by(Resume.created_at.desc())
            .first()
        )

    def get_skills_by_resume(self, resume_id: int) -> list[str]:
        skills = (
            self.db.query(ExtractedSkill)
            .filter(ExtractedSkill.resume_id == resume_id)
            .all()
        )
        return [s.skill_name for s in skills]