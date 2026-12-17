"""
Matches extracted resume text against a curated skills database.
Uses spaCy for text normalization and token matching.
"""
import json
import re
import spacy
from pathlib import Path

# Load spaCy model once at module level (not on every request)
nlp = spacy.load("en_core_web_sm")

# Load the skills database once at module level
_SKILLS_DB_PATH = Path(__file__).parent.parent.parent / "data" / "skills_db.json"

def _load_skills() -> list[str]:
    """Load and flatten all skills from skills_db.json into a single list."""
    with open(_SKILLS_DB_PATH, "r") as f:
        data = json.load(f)
    all_skills = []
    for category_skills in data.values():
        all_skills.extend(category_skills)
    return all_skills


# Preload skills at startup
ALL_SKILLS: list[str] = _load_skills()


def extract_skills(text: str) -> list[str]:
    """
    Extract skills from resume text by matching against the skills database.
    Returns a deduplicated, sorted list of found skills in title case.
    """
    if not text or not text.strip():
        return []

    # Normalize the resume text to lowercase for matching
    normalized_text = text.lower()

    # Remove special characters but keep spaces, slashes, dots, and plus signs
    # (important for skills like C++, .NET, Node.js)
    normalized_text = re.sub(r"[^\w\s\+\#\.\/]", " ", normalized_text)

    found_skills: set[str] = set()

    for skill in ALL_SKILLS:
        skill_lower = skill.lower()

        # Use word boundary matching for single-word skills
        # Use simple substring matching for multi-word skills
        if " " in skill_lower:
            if skill_lower in normalized_text:
                found_skills.add(skill.title())
        else:
            # Word boundary check to avoid partial matches
            # e.g. "r" should not match inside "react" or "docker"
            pattern = r"\b" + re.escape(skill_lower) + r"\b"
            if re.search(pattern, normalized_text):
                found_skills.add(skill.title())

    return sorted(list(found_skills))