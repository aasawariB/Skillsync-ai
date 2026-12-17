"""
Semantic skill matching using Sentence Transformers.
Matches resume skills against required job role skills.
Handles abbreviations and synonyms — e.g. "ML" matches "Machine Learning".
"""
import json
from pathlib import Path
from sentence_transformers import SentenceTransformer, util

# Load model once at module level — not on every request
_model = SentenceTransformer("all-MiniLM-L6-v2")

# Load job roles data once
_JOB_ROLES_PATH = Path(__file__).parent.parent / "data" / "job_roles.json"

def _load_job_roles() -> dict:
    with open(_JOB_ROLES_PATH, "r") as f:
        return json.load(f)

JOB_ROLES: dict = _load_job_roles()
AVAILABLE_ROLES: list[str] = list(JOB_ROLES.keys())

# Similarity threshold — skills above this are considered a match
SIMILARITY_THRESHOLD = 0.65


def get_required_skills(target_role: str) -> list[str]:
    """Return the required skills list for a given job role."""
    role_data = JOB_ROLES.get(target_role)
    if not role_data:
        raise ValueError(f"Unknown job role: {target_role}. Available: {AVAILABLE_ROLES}")
    return role_data["required_skills"]


def match_skills(
    resume_skills: list[str],
    target_role: str,
) -> dict:
    """
    Semantically match resume skills against required skills for a target role.

    Returns a dict with:
    - match_percentage: float (0-100)
    - matched_skills: list of required skills the user has
    - missing_skills: list of required skills the user is missing
    - resume_skills: the original resume skills list
    """
    if not resume_skills:
        required = get_required_skills(target_role)
        return {
            "match_percentage": 0.0,
            "matched_skills": [],
            "missing_skills": required,
            "resume_skills": [],
        }

    required_skills = get_required_skills(target_role)

    # Encode all skills into vector embeddings
    resume_embeddings = _model.encode(resume_skills, convert_to_tensor=True)
    required_embeddings = _model.encode(required_skills, convert_to_tensor=True)

    matched: list[str] = []
    missing: list[str] = []

    for i, req_skill in enumerate(required_skills):
        req_embedding = required_embeddings[i]

        # Compare this required skill against all resume skills
        similarities = util.cos_sim(req_embedding, resume_embeddings)[0]
        best_score = float(similarities.max())

        if best_score >= SIMILARITY_THRESHOLD:
            matched.append(req_skill)
        else:
            missing.append(req_skill)

    total = len(required_skills)
    match_percentage = round((len(matched) / total) * 100, 1) if total > 0 else 0.0

    return {
        "match_percentage": match_percentage,
        "matched_skills": matched,
        "missing_skills": missing,
        "resume_skills": resume_skills,
    }