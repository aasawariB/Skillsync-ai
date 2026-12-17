# SkillSync AI

**An AI-Powered Resume Analysis and Skill Gap Assessment Platform**

## About the Project

SkillSync AI is a web-based application designed to help users evaluate their resumes against specific job roles. It leverages Natural Language Processing (NLP) and semantic similarity techniques to extract skills, analyze job requirements, identify skill gaps, and assess how well a candidate's profile aligns with a selected career role.

The platform aims to simplify career planning by providing insights into existing skills and areas that require improvement.

## Features

- **User Authentication:** Secure user registration and login using JWT-based authentication.
- **Resume Parsing:** Upload resumes in PDF and DOCX formats and extract relevant information.
- **Skill Extraction:** Identify technical and professional skills from resumes using NLP.
- **Semantic Skill Matching:** Compare extracted resume skills with job-role requirements using Sentence Transformers.
- **Skill Gap Analysis:** Identify missing skills by comparing a candidate's profile against selected job roles.
- **Job Role Analysis:** Evaluate resume relevance across predefined job roles.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

### Backend
- Python
- FastAPI
- SQLAlchemy
- Alembic
- JWT Authentication
- bcrypt

### Database
- PostgreSQL

### NLP & AI
- spaCy
- Sentence Transformers

## Project Architecture

The project follows a modular architecture with separate frontend and backend components.

```text
SkillSync AI
│
├── Frontend (React + TypeScript)
│   ├── Components
│   ├── Pages
│   ├── Layouts
│   ├── Context
│   ├── Hooks
│   ├── Services
│   └── Types
│
├── Backend (FastAPI)
│   ├── Core
│   ├── Dependencies
│   ├── Models
│   ├── Schemas
│   ├── Routers
│   ├── Repositories
│   └── Services
│       └── NLP
│
└── Database (PostgreSQL)
    ├── Users
    ├── Resumes
    └── Skill Analyses
```

### Current Status

The core resume analysis and skill gap assessment functionalities have been implemented. AI-powered personalized learning roadmap generation is currently under development.

### Implemented

- User registration and authentication.
- Resume upload and parsing (PDF and DOCX).
- NLP-based skill extraction.
- Semantic similarity-based skill matching.
- Job-role-based resume analysis.
- Skill gap identification.
- PostgreSQL database integration.
- Database schema management using Alembic migrations.

### Future Scope

- Integration of Google Gemini API for personalized learning roadmap generation.
- AI-driven learning recommendations based on identified skill gaps.
- Expanded job-role and skill database.
- Enhanced career guidance and resume analysis capabilities.

## Author

**Aasawari Bhondge**

