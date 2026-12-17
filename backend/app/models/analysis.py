from datetime import datetime, timezone
from sqlalchemy import String, Integer, Float, ForeignKey, DateTime, Text
from sqlalchemy.orm import Mapped, mapped_column
from app.core.database import Base


class SkillAnalysis(Base):
    __tablename__ = "skill_analyses"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("users.id"), nullable=False, index=True
    )
    resume_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("resumes.id"), nullable=False
    )
    target_role: Mapped[str] = mapped_column(String(100), nullable=False)
    match_percentage: Mapped[float] = mapped_column(Float, nullable=False)

    # Stored as comma-separated strings for simplicity
    matched_skills: Mapped[str] = mapped_column(Text, nullable=False, default="")
    missing_skills: Mapped[str] = mapped_column(Text, nullable=False, default="")
    resume_skills: Mapped[str] = mapped_column(Text, nullable=False, default="")

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    def __repr__(self) -> str:
        return f"<SkillAnalysis id={self.id} role={self.target_role} match={self.match_percentage}%>"