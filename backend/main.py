from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routers import auth_router, resume_router, analysis_router

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description="SkillSync AI – Intelligent Skill Gap Analyzer API",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router, prefix="/api/v1/auth", tags=["Authentication"])
app.include_router(resume_router.router, prefix="/api/v1/resume", tags=["Resume"])
app.include_router(analysis_router.router, prefix="/api/v1/analysis", tags=["Analysis"])


@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "app": settings.APP_NAME}