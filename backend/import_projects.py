import json
from pathlib import Path
from psycopg2.extras import Json
from db_connection import get_connection

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "projects_data.json"

CAREER_MAPPING = {
    "genai-engineer": 1,
    "llm-engineer": 2,
    "ai-agent-developer": 3,
    "machine-learning-engineer": 4,
    "mlops-engineer": 5,
    "ai-application-developer": 6
}

def import_projects():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        projects = json.load(file)

    conn = get_connection()

    if conn is None:
        print("Database connection failed.")
        return

    try:
        cursor = conn.cursor()

        for project in projects:
            career_id = CAREER_MAPPING.get(project["roleId"])

            if career_id is None:
                raise ValueError(f"Career mapping missing: {project['roleId']}")

            cursor.execute("""
                INSERT INTO projects (
                    project_id,
                    career_id,
                    role_id,
                    role,
                    title,
                    level,
                    duration,
                    description,
                    objective,
                    technologies,
                    project_data
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                ON CONFLICT (project_id)
                DO UPDATE SET
                    career_id = EXCLUDED.career_id,
                    role_id = EXCLUDED.role_id,
                    role = EXCLUDED.role,
                    title = EXCLUDED.title,
                    level = EXCLUDED.level,
                    duration = EXCLUDED.duration,
                    description = EXCLUDED.description,
                    objective = EXCLUDED.objective,
                    technologies = EXCLUDED.technologies,
                    project_data = EXCLUDED.project_data
            """, (
                project["id"],
                career_id,
                project["roleId"],
                project["role"],
                project["title"],
                project.get("level"),
                project.get("duration"),
                project.get("description"),
                project.get("objective"),
                Json(project.get("technologies", [])),
                Json(project)
            ))

        conn.commit()
        print(f"Successfully imported {len(projects)} projects!")

        cursor.close()

    except Exception as error:
        conn.rollback()
        print("Import failed:", error)

    finally:
        conn.close()


if __name__ == "__main__":
    import_projects()