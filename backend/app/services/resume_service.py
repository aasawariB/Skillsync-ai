import os
import uuid
from fastapi import UploadFile, HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.resume_repository import ResumeRepository
from app.services.nlp.parser import extract_text
from app.services.nlp.skill_extractor import extract_skills
from app.schemas.resume import ResumeUploadResponse, ResumeResponse
from app.models.user import User

# Directory where uploaded resumes are saved
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

ALLOWED_EXTENSIONS = {".pdf", ".docx"}
MAX_FILE_SIZE_MB = 5


class ResumeService:
    def __init__(self, db: Session):
        self.repo = ResumeRepository(db)

    async def upload_resume(
        self, file: UploadFile, current_user: User
    ) -> ResumeUploadResponse:
        # Validate file extension
        filename = file.filename or "resume"
        ext = os.path.splitext(filename)[1].lower()
        if ext not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only PDF and DOCX files are supported.",
            )

        # Read file contents
        contents = await file.read()

        # Validate file size
        size_mb = len(contents) / (1024 * 1024)
        if size_mb > MAX_FILE_SIZE_MB:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"File size must be under {MAX_FILE_SIZE_MB}MB.",
            )

        # Save file to disk with a unique name to avoid collisions
        unique_name = f"{uuid.uuid4().hex}{ext}"
        file_path = os.path.join(UPLOAD_DIR, unique_name)
        with open(file_path, "wb") as f:
            f.write(contents)

        # Extract text from the file
        try:
            raw_text = extract_text(file_path)
        except ValueError as e:
            os.remove(file_path)
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=str(e),
            )

        if not raw_text.strip():
            os.remove(file_path)
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="Could not extract text from this file. Please use a text-based PDF or DOCX.",
            )

        # Extract skills using NLP
        skills = extract_skills(raw_text)

        # Save resume and skills to database
        resume = self.repo.create_resume(
            user_id=current_user.id,
            filename=filename,
            file_path=file_path,
            raw_text=raw_text,
        )
        self.repo.save_skills(resume.id, skills)

        return ResumeUploadResponse(
            resume_id=resume.id,
            filename=filename,
            extracted_skills=skills,
            skill_count=len(skills),
            message=f"Resume uploaded successfully. Found {len(skills)} skills.",
        )

    def get_my_resume(self, current_user: User) -> ResumeResponse:
        resume = self.repo.get_resume_by_user(current_user.id)
        if not resume:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No resume uploaded yet.",
            )
        skills = self.repo.get_skills_by_resume(resume.id)
        return ResumeResponse(
            id=resume.id,
            filename=resume.filename,
            extracted_skills=skills,
            created_at=resume.created_at,
        )