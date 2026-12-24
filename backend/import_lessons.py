import json
from pathlib import Path
from db_connection import get_connection


# Load exported lesson content
BASE_DIR = Path(__file__).resolve().parent
JSON_FILE = BASE_DIR / "lesson_content.json"

with open(JSON_FILE, "r", encoding="utf-8") as file:
    lesson_records = json.load(file)


# Map frontend career IDs to PostgreSQL career names
career_mapping = {
    "genai-engineer": "GenAI Engineer",
    "llm-engineer": "LLM Engineer",
    "ai-agent-developer": "AI Agent Developer",
    "ml-engineer": "Machine Learning Engineer",
    "ai-application-developer": "AI Application Developer",
    "mlops-engineer": "MLOps Engineer"
}


def import_lessons():

    conn = get_connection()

    if conn is None:
        raise Exception("Database connection failed")

    cursor = None
    total_imported = 0

    try:
        cursor = conn.cursor()

        for role_id, career_name in career_mapping.items():

            print(f"\nImporting lessons: {career_name}")

            # Find career ID
            cursor.execute("""
                SELECT career_id
                FROM careers
                WHERE career_name = %s;
            """, (career_name,))

            career = cursor.fetchone()

            if career is None:
                raise ValueError(
                    f"Career not found: {career_name}"
                )

            career_id = career[0]

            career_lessons = [
                lesson for lesson in lesson_records
                if lesson["roleId"] == role_id
            ]

            for lesson in career_lessons:

                # Find corresponding database module
                cursor.execute("""
                    SELECT module_id
                    FROM learning_modules
                    WHERE career_id = %s
                    AND source_module_id = %s;
                """, (
                    career_id,
                    lesson["sourceModuleId"]
                ))

                module = cursor.fetchone()

                if module is None:
                    raise ValueError(
                        f"Module not found: {lesson['moduleTitle']}"
                    )

                module_id = module[0]

                # Insert or update lesson
                cursor.execute("""
                    INSERT INTO learning_lessons (
                        module_id,
                        topic_index,
                        title,
                        introduction,
                        explanation,
                        key_points,
                        example_text,
                        code_example,
                        interview_questions,
                        exercise
                    )
                    VALUES (
                        %s, %s, %s, %s, %s,
                        %s::jsonb, %s, %s, %s::jsonb, %s
                    )

                    ON CONFLICT (module_id, topic_index)

                    DO UPDATE SET
                        title = EXCLUDED.title,
                        introduction = EXCLUDED.introduction,
                        explanation = EXCLUDED.explanation,
                        key_points = EXCLUDED.key_points,
                        example_text = EXCLUDED.example_text,
                        code_example = EXCLUDED.code_example,
                        interview_questions =
                            EXCLUDED.interview_questions,
                        exercise = EXCLUDED.exercise,
                        updated_at = CURRENT_TIMESTAMP;
                """, (
                    module_id,
                    lesson["topicIndex"],
                    lesson["topicTitle"],
                    lesson["introduction"],
                    lesson["explanation"],
                    json.dumps(lesson["keyPoints"]),
                    lesson["example"],
                    lesson["codeExample"],
                    json.dumps(lesson["interview"]),
                    lesson["exercise"]
                ))

                total_imported += 1

            print(
                f"Imported {len(career_lessons)} lessons."
            )

        conn.commit()

        print("\n================================")
        print("LESSON IMPORT SUCCESSFUL!")
        print("================================")
        print(f"Total lessons imported: {total_imported}")

    except Exception:
        conn.rollback()
        raise

    finally:
        if cursor:
            cursor.close()

        conn.close()


if __name__ == "__main__":
    import_lessons()