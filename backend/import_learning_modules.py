import json
from pathlib import Path
from db_connection import get_connection


# Load exported learning modules
BASE_DIR = Path(__file__).resolve().parent
JSON_FILE = BASE_DIR / "learning_modules.json"

with open(JSON_FILE, "r", encoding="utf-8") as file:
    learning_data = json.load(file)


# Connect frontend career names to PostgreSQL career names
career_mapping = {
    "genai-engineer": "GenAI Engineer",
    "llm-engineer": "LLM Engineer",
    "ai-agent-developer": "AI Agent Developer",
    "ml-engineer": "Machine Learning Engineer",
    "ai-application-developer": "AI Application Developer",
    "mlops-engineer": "MLOps Engineer"
}


def import_modules():

    conn = get_connection()

    if conn is None:
        raise Exception("Database connection failed")

    cursor = None
    total_modules = 0
    total_topics = 0

    try:
        cursor = conn.cursor()

        for career_slug, career_name in career_mapping.items():

            modules = learning_data.get(career_slug)

            if not isinstance(modules, list):
                raise ValueError(
                    f"Missing learning modules for {career_slug}"
                )

            # Find career ID
            cursor.execute("""
                SELECT career_id
                FROM careers
                WHERE career_name = %s;
            """, (career_name,))

            result = cursor.fetchone()

            if result is None:
                raise ValueError(
                    f"Career not found: {career_name}"
                )

            career_id = result[0]

            print(f"\nImporting: {career_name}")

            for module_order, module in enumerate(modules, start=1):

                source_id = module["id"]
                topics = module.get("topics", [])

                # Insert or update learning module
                cursor.execute("""
                    INSERT INTO learning_modules
                    (
                        career_id,
                        source_module_id,
                        title,
                        level,
                        duration,
                        description,
                        display_order
                    )
                    VALUES (%s, %s, %s, %s, %s, %s, %s)

                    ON CONFLICT (career_id, source_module_id)
                    DO UPDATE SET
                        title = EXCLUDED.title,
                        level = EXCLUDED.level,
                        duration = EXCLUDED.duration,
                        description = EXCLUDED.description,
                        display_order = EXCLUDED.display_order

                    RETURNING module_id;
                """, (
                    career_id,
                    source_id,
                    module["title"],
                    module["level"],
                    module["duration"],
                    module["description"],
                    module_order
                ))

                module_id = cursor.fetchone()[0]

                # Replace existing topics for this module
                cursor.execute("""
                    DELETE FROM learning_topics
                    WHERE module_id = %s;
                """, (module_id,))

                # Insert topics
                for topic_order, topic in enumerate(topics, start=1):

                    cursor.execute("""
                        INSERT INTO learning_topics
                        (
                            module_id,
                            topic_title,
                            display_order
                        )
                        VALUES (%s, %s, %s);
                    """, (
                        module_id,
                        topic,
                        topic_order
                    ))

                    total_topics += 1

                total_modules += 1

                print(f"  Imported: {module['title']}")

        conn.commit()

        print("\n================================")
        print("LEARNING IMPORT SUCCESSFUL!")
        print("================================")
        print(f"Total modules: {total_modules}")
        print(f"Total topics: {total_topics}")
        print("All six careers processed successfully.")

    except Exception:
        conn.rollback()
        raise

    finally:
        if cursor:
            cursor.close()

        conn.close()


if __name__ == "__main__":
    import_modules()