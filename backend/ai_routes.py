
import json

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

from db_connection import get_connection

from ai.tutor import ask_ai_tutor
from ai.quiz_generator import generate_quiz
from ai.answer_evaluator import evaluate_answer
from ai.weakness_detector import detect_weak_areas
from ai.learning_analytics import calculate_learning_analytics


router = APIRouter(
    prefix="/ai",
    tags=["AI Learning System"]
)


# =====================================================
# REQUEST MODELS
# =====================================================

class TutorRequest(BaseModel):
    question: str
    lesson_id: Optional[int] = None
    learner_level: str = "Beginner"
    conversation_history: List[Dict[str, str]] = Field(
        default_factory=list
    )


class QuizRequest(BaseModel):
    user_id: int
    career_id: int
    module_id: int
    lesson_id: int
    difficulty: str = "Beginner"
    total_questions: int = Field(default=5, ge=1, le=20)


class AnswerEvaluationRequest(BaseModel):
    question: str
    expected_answer: str
    learner_answer: str
    lesson_id: Optional[int] = None


class QuizSubmissionRequest(BaseModel):
    user_id: int
    quiz_id: int
    answers: List[Dict[str, Any]]


# =====================================================
# DATABASE HELPER
# =====================================================

def get_lesson_content(lesson_id: int):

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
                lesson_id,
                module_id,
                title,
                introduction,
                explanation,
                key_points,
                example_text,
                code_example,
                exercise
            FROM learning_lessons
            WHERE lesson_id = %s;
        """, (lesson_id,))

        lesson = cursor.fetchone()

        if not lesson:
            raise HTTPException(
                status_code=404,
                detail="Lesson not found"
            )

        return {
            "lesson_id": lesson[0],
            "module_id": lesson[1],
            "title": lesson[2],
            "introduction": lesson[3],
            "explanation": lesson[4],
            "key_points": lesson[5],
            "example": lesson[6],
            "code_example": lesson[7],
            "exercise": lesson[8]
        }

    finally:
        if cursor:
            cursor.close()

        conn.close()


# =====================================================
# 1. AI TUTOR
# =====================================================

@router.post("/tutor")
def ai_tutor(request: TutorRequest):

    lesson_context = ""

    if request.lesson_id:
        lesson = get_lesson_content(request.lesson_id)
        lesson_context = str(lesson)

    try:
        result = ask_ai_tutor(
            question=request.question,
            lesson_context=lesson_context,
            conversation_history=request.conversation_history,
            learner_level=request.learner_level
        )

        return {
            "success": True,
            "feature": "AI Tutor",
            "data": result
        }

    except Exception as e:
        raise HTTPException(
            status_code=503,
            detail=f"AI Tutor failed: {str(e)}"
        )


# # =====================================================
# 2. AI QUIZ GENERATOR
# =====================================================

@router.post("/generate-quiz")
def ai_quiz_generator(request: QuizRequest):

    # Retrieve lesson from database
    lesson = get_lesson_content(request.lesson_id)

    if not lesson:
        raise HTTPException(
            status_code=404,
            detail="Lesson not found"
        )

    # Use the actual module ID stored in the database
    actual_module_id = int(lesson["module_id"])

    lesson_content = f"""
    Title: {lesson['title']}

    Introduction: {lesson.get('introduction', '')}

    Explanation: {lesson.get('explanation', '')}

    Key Points: {lesson.get('key_points', '')}

    Example: {lesson.get('example', lesson.get('example_text', ''))}

    Code Example: {lesson.get('code_example', '')}
    """

    # Generate questions
    try:
        questions = generate_quiz(
            lesson_content=lesson_content,
            difficulty=request.difficulty,
            total_questions=request.total_questions
        )

    except Exception as e:
        raise HTTPException(
            status_code=503,
            detail=f"Quiz generation failed: {str(e)}"
        )

    if not questions:
        raise HTTPException(
            status_code=500,
            detail="No questions were generated"
        )

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:
        cursor = conn.cursor()

        # Save quiz using the actual database module ID
        cursor.execute("""
            INSERT INTO learning_quizzes (
                user_id,
                career_id,
                module_id,
                lesson_id,
                quiz_title,
                difficulty,
                total_questions
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            RETURNING quiz_id;
        """, (
            request.user_id,
            request.career_id,
            actual_module_id,
            request.lesson_id,
            f"{lesson['title']} Quiz",
            request.difficulty,
            len(questions)
        ))

        quiz_id = cursor.fetchone()[0]

        # Save individual questions
        saved_questions = []

        for question in questions:

            cursor.execute("""
                INSERT INTO quiz_questions (
                    quiz_id,
                    question_text,
                    question_type,
                    options,
                    correct_answer,
                    explanation,
                    difficulty
                )
                VALUES (
                    %s,
                    %s,
                    %s,
                    %s::jsonb,
                    %s::jsonb,
                    %s,
                    %s
                )
                RETURNING question_id;
            """, (
                quiz_id,
                question["question"],
                "single_select",
                json.dumps(question["options"]),
                json.dumps(question["correct_answer"]),
                question.get("explanation", ""),
                request.difficulty
            ))

            question_id = cursor.fetchone()[0]

            # Add every question to response
            saved_questions.append({
                "question_id": question_id,
                "question": question["question"],
                "options": question["options"],
                "correct_answer": question["correct_answer"],
                "explanation": question.get("explanation", "")
            })

        conn.commit()

        return {
            "success": True,
            "quiz_id": quiz_id,
            "quiz_title": f"{lesson['title']} Quiz",
            "total_questions": len(saved_questions),
            "questions": saved_questions
        }

    except Exception as e:

        conn.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Failed to save quiz: {str(e)}"
        )

    finally:

        if cursor:
            cursor.close()

        conn.close()
# =====================================================
# 3. AI ANSWER EVALUATOR
# =====================================================

@router.post("/evaluate-answer")
def ai_answer_evaluator(request: AnswerEvaluationRequest):

    lesson_context = ""

    if request.lesson_id:

        lesson = get_lesson_content(request.lesson_id)

        lesson_context = str(lesson)

    try:

        result = evaluate_answer(
            question=request.question,
            expected_answer=request.expected_answer,
            learner_answer=request.learner_answer,
            lesson_context=lesson_context
        )

        return {
            "success": True,
            "feature": "AI Answer Evaluator",
            "evaluation": result
        }

    except Exception as e:

        raise HTTPException(
            status_code=503,
            detail=f"Answer evaluation failed: {str(e)}"
        )


# =====================================================
# 4. QUIZ SUBMISSION AND WEAK AREA DETECTION
# =====================================================

@router.post("/submit-quiz")
def submit_quiz(request: QuizSubmissionRequest):

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:

        cursor = conn.cursor()

        # Verify quiz ownership and retrieve lesson title

        cursor.execute("""
            SELECT
                q.quiz_id,
                q.career_id,
                q.module_id,
                q.lesson_id,
                l.title
            FROM learning_quizzes q
            LEFT JOIN learning_lessons l
                ON q.lesson_id = l.lesson_id
            WHERE q.quiz_id = %s
              AND q.user_id = %s;
        """, (
            request.quiz_id,
            request.user_id
        ))

        quiz = cursor.fetchone()

        if not quiz:
            raise HTTPException(
                status_code=404,
                detail="Quiz not found for this user"
            )

        lesson_title = quiz[4] or "General Learning"

        # Retrieve quiz questions

        cursor.execute("""
            SELECT
                question_id,
                question_text,
                correct_answer,
                explanation
            FROM quiz_questions
            WHERE quiz_id = %s
            ORDER BY question_id;
        """, (request.quiz_id,))

        questions = cursor.fetchall()

        if not questions:
            raise HTTPException(
                status_code=400,
                detail="Quiz contains no questions"
            )

        # Validate submitted answers

        submitted_answers = {
            answer["question_id"]: answer["answer"]
            for answer in request.answers
        }

        question_ids = {
            row[0] for row in questions
        }

        if (
            len(submitted_answers) != len(request.answers)
            or set(submitted_answers) != question_ids
        ):
            raise HTTPException(
                status_code=400,
                detail="Submit exactly one answer for every quiz question"
            )

        # Evaluate answers

        correct_answers = 0

        answer_results = []

        weakness_attempts = []

        for row in questions:

            question_id = row[0]
            question_text = row[1]
            correct_answer = row[2]
            explanation = row[3]

            selected_answer = submitted_answers[question_id]

            is_correct = (
                selected_answer == correct_answer
            )

            if is_correct:
                correct_answers += 1

            answer_results.append({
                "question_id": question_id,
                "question": question_text,
                "selected_answer": selected_answer,
                "correct_answer": correct_answer,
                "is_correct": is_correct,
                "explanation": explanation
            })

            weakness_attempts.append({
                "topic_name": lesson_title,
                "is_correct": is_correct
            })

        total_questions = len(questions)

        score = round(
            (correct_answers / total_questions) * 100,
            2
        )

        # Save quiz attempt

        user_answers_json = json.dumps([
            {
                "question_id": q["question_id"],
                "answer": q["selected_answer"]
            }
            for q in answer_results
        ])

        cursor.execute("""
            INSERT INTO quiz_attempts (
                user_id,
                quiz_id,
                total_questions,
                correct_answers,
                score,
                user_answers,
                feedback
            )
            VALUES (
                %s,
                %s,
                %s,
                %s,
                %s,
                %s::jsonb,
                %s
            );
        """, (
            request.user_id,
            request.quiz_id,
            total_questions,
            correct_answers,
            score,
            user_answers_json,
            f"You scored {score}%"
        ))

        # Detect weak areas

        weak_areas = detect_weak_areas(
            weakness_attempts
        )

        # Update weakness records

        for area in weak_areas:

            cursor.execute("""
                SELECT
                    weakness_id,
                    total_attempts,
                    incorrect_attempts
                FROM learning_weak_areas
                WHERE user_id = %s
                  AND lesson_id = %s
                  AND topic_name = %s;
            """, (
                request.user_id,
                quiz[3],
                area["topic_name"]
            ))

            existing = cursor.fetchone()

            if existing:

                weakness_id = existing[0]

                cumulative_total = (
                    existing[1] + area["total_attempts"]
                )

                cumulative_incorrect = (
                    existing[2] + area["incorrect_attempts"]
                )

                cumulative_score = round(
                    (cumulative_incorrect / cumulative_total) * 100,
                    2
                )

                if cumulative_score >= 70:
                    weakness_level = "High"

                elif cumulative_score >= 40:
                    weakness_level = "Medium"

                else:
                    weakness_level = "Low"

                cursor.execute("""
                    UPDATE learning_weak_areas
                    SET
                        total_attempts = %s,
                        incorrect_attempts = %s,
                        weakness_score = %s,
                        weakness_level = %s,
                        improvement_suggestion = %s,
                        last_assessed_at = CURRENT_TIMESTAMP,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE weakness_id = %s;
                """, (
                    cumulative_total,
                    cumulative_incorrect,
                    cumulative_score,
                    weakness_level,
                    area["improvement_suggestion"],
                    weakness_id
                ))

            else:

                cursor.execute("""
                    INSERT INTO learning_weak_areas (
                        user_id,
                        career_id,
                        module_id,
                        lesson_id,
                        topic_name,
                        total_attempts,
                        incorrect_attempts,
                        weakness_score,
                        weakness_level,
                        improvement_suggestion
                    )
                    VALUES (
                        %s, %s, %s, %s, %s,
                        %s, %s, %s, %s, %s
                    );
                """, (
                    request.user_id,
                    quiz[1],
                    quiz[2],
                    quiz[3],
                    area["topic_name"],
                    area["total_attempts"],
                    area["incorrect_attempts"],
                    area["weakness_score"],
                    area["weakness_level"],
                    area["improvement_suggestion"]
                ))

        conn.commit()

        return {
            "success": True,
            "quiz_id": request.quiz_id,
            "total_questions": total_questions,
            "correct_answers": correct_answers,
            "score": score,
            "answer_results": answer_results,
            "weak_areas": weak_areas
        }

    except HTTPException:

        conn.rollback()
        raise

    except Exception as e:

        conn.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Quiz submission failed: {str(e)}"
        )

    finally:

        if cursor:
            cursor.close()

        conn.close()


# =====================================================
# 5. LEARNING DASHBOARD
# =====================================================

@router.get("/learning-dashboard/{user_id}")
def learning_dashboard(user_id: int):

    conn = get_connection()

    if conn is None:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )

    cursor = None

    try:

        cursor = conn.cursor()

        # Learning progress

        cursor.execute("""
            SELECT
                completion_status,
                progress_percentage
            FROM learning_progress
            WHERE user_id = %s;
        """, (user_id,))

        progress_records = [
            {
                "completion_status": row[0],
                "progress_percentage": float(row[1] or 0)
            }
            for row in cursor.fetchall()
        ]

        # Quiz performance

        cursor.execute("""
            SELECT
                score,
                total_questions,
                correct_answers
            FROM quiz_attempts
            WHERE user_id = %s
            ORDER BY attempted_at DESC;
        """, (user_id,))

        quiz_attempts = [
            {
                "score": float(row[0] or 0),
                "total_questions": row[1] or 0,
                "correct_answers": row[2] or 0
            }
            for row in cursor.fetchall()
        ]

        # Weak areas

        cursor.execute("""
            SELECT
                topic_name,
                total_attempts,
                incorrect_attempts,
                weakness_score,
                weakness_level,
                improvement_suggestion
            FROM learning_weak_areas
            WHERE user_id = %s
            ORDER BY weakness_score DESC;
        """, (user_id,))

        weak_areas = [
            {
                "topic_name": row[0],
                "total_attempts": row[1],
                "incorrect_attempts": row[2],
                "weakness_score": float(row[3] or 0),
                "weakness_level": row[4],
                "improvement_suggestion": row[5]
            }
            for row in cursor.fetchall()
        ]

        # Calculate dashboard analytics

        dashboard = calculate_learning_analytics(
            progress_records,
            quiz_attempts,
            weak_areas
        )

        return {
            "success": True,
            "user_id": user_id,
            "dashboard": dashboard
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Dashboard retrieval failed: {str(e)}"
        )

    finally:

        if cursor:
            cursor.close()

        conn.close()