from dotenv import load_dotenv

# Load environment variables before importing AI modules
load_dotenv(override=True)

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from db_connection import get_connection
from ai_routes import router as ai_router


# Initialize FastAPI
app = FastAPI(title="GenAI Career Hub")

app.include_router(ai_router)


# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to GenAI Career Hub!"
    }


@app.get("/health")
def health():
    return {
        "status": "API is running successfully"
    }


# ==========================================
# CAREERS API
# ==========================================

@app.get("/careers")
def get_careers():

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = conn.cursor()

        cursor.execute("""
            SELECT career_id, career_name, description, required_skills
            FROM careers
            ORDER BY career_id;
        """)

        rows = cursor.fetchall()

        return [
            {
                "career_id": row[0],
                "career_name": row[1],
                "description": row[2],
                "required_skills": row[3]
            }
            for row in rows
        ]

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve career data"
        ) from e

    finally:
        if cursor:
            cursor.close()
        conn.close()


# ==========================================
# INDIVIDUAL CAREER DETAILS API
# ==========================================

@app.get("/careers/{career_id}/details")
def get_career_details(career_id: int):

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = conn.cursor()

        # Basic career information
        cursor.execute("""
            SELECT career_id, career_name, description, required_skills
            FROM careers
            WHERE career_id = %s;
        """, (career_id,))

        career = cursor.fetchone()

        if not career:
            raise HTTPException(
                status_code=404,
                detail="Career not found"
            )

        # Technical skills
        cursor.execute("""
            SELECT s.skill_name
            FROM career_skills cs
            JOIN skills s ON cs.skill_id = s.skill_id
            WHERE cs.career_id = %s
            ORDER BY cs.display_order;
        """, (career_id,))

        skills = [row[0] for row in cursor.fetchall()]

        # Career suitability
        cursor.execute("""
            SELECT description
            FROM career_suitability
            WHERE career_id = %s
            ORDER BY display_order;
        """, (career_id,))

        suitable = [row[0] for row in cursor.fetchall()]

        # Responsibilities
        cursor.execute("""
            SELECT responsibility
            FROM career_responsibilities
            WHERE career_id = %s
            ORDER BY display_order;
        """, (career_id,))

        responsibilities = [
            row[0] for row in cursor.fetchall()
        ]

        # Tools and technologies
        cursor.execute("""
            SELECT tool_name, image_url
            FROM career_tools
            WHERE career_id = %s
            ORDER BY display_order;
        """, (career_id,))

        tools = [
            [row[0], row[1]]
            for row in cursor.fetchall()
        ]

        # Learning roadmap
        cursor.execute("""
            SELECT roadmap_step
            FROM career_roadmaps
            WHERE career_id = %s
            ORDER BY display_order;
        """, (career_id,))

        roadmap = [
            row[0] for row in cursor.fetchall()
        ]

        # Preparation modules
        cursor.execute("""
            SELECT module_title
            FROM career_modules
            WHERE career_id = %s
            ORDER BY display_order;
        """, (career_id,))

        modules = [
            row[0] for row in cursor.fetchall()
        ]

        return {
            "career_id": career[0],
            "career_name": career[1],
            "description": career[2],
            "required_skills": career[3],
            "skills": skills,
            "suitable": suitable,
            "responsibilities": responsibilities,
            "tools": tools,
            "roadmap": roadmap,
            "modules": modules
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve career details"
        ) from e

    finally:
        if cursor:
            cursor.close()
        conn.close()


# ==========================================
# LEARNING MODULES API
# ==========================================

@app.get("/careers/{career_id}/learning-modules")
def get_learning_modules(career_id: int):

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = conn.cursor()

        # Verify career exists
        cursor.execute("""
            SELECT career_name
            FROM careers
            WHERE career_id = %s;
        """, (career_id,))

        career = cursor.fetchone()

        if not career:
            raise HTTPException(
                status_code=404,
                detail="Career not found"
            )

        # Retrieve modules and topics
        cursor.execute("""
            SELECT
                lm.module_id,
                lm.source_module_id,
                lm.title,
                lm.level,
                lm.duration,
                lm.description,
                lt.topic_title
            FROM learning_modules lm
            LEFT JOIN learning_topics lt
                ON lm.module_id = lt.module_id
            WHERE lm.career_id = %s
            ORDER BY
                lm.display_order,
                lt.display_order;
        """, (career_id,))

        rows = cursor.fetchall()

        modules = {}

        for row in rows:

            module_id = row[0]

            if module_id not in modules:
                modules[module_id] = {
                    "id": row[1],
                    "database_module_id": module_id,
                    "title": row[2],
                    "level": row[3],
                    "duration": row[4],
                    "description": row[5],
                    "topics": []
                }

            if row[6] is not None:
                modules[module_id]["topics"].append(row[6])

        return list(modules.values())

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve learning modules"
        ) from e

    finally:
        if cursor:
            cursor.close()
        conn.close()


# ==========================================
# INDIVIDUAL LESSON API
# ==========================================

@app.get(
    "/careers/{career_id}/learning-modules/{module_id}/lessons/{topic_index}"
)
def get_lesson_details(
    career_id: int,
    module_id: int,
    topic_index: int
):

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                ll.lesson_id,
                lm.source_module_id,
                ll.topic_index,
                ll.title,
                lm.title,
                lm.level,
                ll.introduction,
                ll.explanation,
                ll.key_points,
                ll.example_text,
                ll.code_example,
                ll.interview_questions,
                ll.exercise
            FROM learning_lessons ll
            JOIN learning_modules lm
                ON ll.module_id = lm.module_id
            JOIN careers c
                ON lm.career_id = c.career_id
            WHERE c.career_id = %s
              AND lm.source_module_id = %s
              AND ll.topic_index = %s;
        """, (career_id, module_id, topic_index))

        lesson = cursor.fetchone()

        if not lesson:
            raise HTTPException(
                status_code=404,
                detail="Lesson not found"
            )

        return {
            "lesson_id": lesson[0],
            "module_id": lesson[1],
            "topic_index": lesson[2],
            "title": lesson[3],
            "moduleTitle": lesson[4],
            "level": lesson[5],
            "introduction": lesson[6],
            "explanation": lesson[7],
            "keyPoints": lesson[8],
            "example": lesson[9],
            "codeExample": lesson[10],
            "interview": lesson[11],
            "exercise": lesson[12]
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve lesson content"
        ) from e

    finally:
        if cursor:
            cursor.close()
        conn.close()


# ==========================================
# PROJECTS API
# ==========================================

@app.get("/projects")
def get_projects():

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = conn.cursor()

        cursor.execute("""
            SELECT project_data
            FROM projects
            ORDER BY career_id;
        """)

        rows = cursor.fetchall()

        projects = [row[0] for row in rows]

        return projects

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        if cursor:
            cursor.close()
        conn.close()


@app.get("/projects/{project_id}")
def get_project(project_id: str):

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = conn.cursor()

        cursor.execute("""
            SELECT project_data
            FROM projects
            WHERE project_id = %s;
        """, (project_id,))

        result = cursor.fetchone()

        if result is None:
            raise HTTPException(
                status_code=404,
                detail="Project not found"
            )

        return result[0]

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        if cursor:
            cursor.close()
        conn.close()