import json
import re
import random

from ai.ai_service import ai_service


# =====================================================
# HELPER: NORMALIZE LESSON CONTENT
# =====================================================

def normalize_lesson_content(lesson_content):

    if isinstance(lesson_content, dict):
        return lesson_content

    if isinstance(lesson_content, str):
        try:
            parsed = json.loads(lesson_content)

            if isinstance(parsed, dict):
                return parsed

        except json.JSONDecodeError:
            pass

        return {
            "explanation": lesson_content
        }

    raise ValueError("Invalid lesson content")


# =====================================================
# HELPER: GET ALL LESSON TEXT
# =====================================================

def get_lesson_text(lesson_content):

    content = normalize_lesson_content(lesson_content)

    parts = []

    for key, value in content.items():

        if isinstance(value, list):
            parts.extend(str(item) for item in value)

        elif isinstance(value, dict):
            parts.append(json.dumps(value))

        elif value:
            parts.append(str(value))

    return " ".join(parts).lower()


# =====================================================
# OFFLINE QUESTION BANK
# =====================================================

def build_question_bank(lesson_content, difficulty):

    content = get_lesson_text(lesson_content)

    questions = []

    def add_question(question, correct, wrong, explanation):

        questions.append({
            "question": question,
            "options": [correct] + wrong,
            "correct_answer": correct,
            "explanation": explanation
        })

    # -------------------------------------------------
    # PYTHON SYNTAX
    # -------------------------------------------------

    if "syntax" in content:

        if difficulty == "Beginner":

            add_question(
                "What does Python syntax define?",
                "The rules for writing valid Python code",
                [
                    "The physical structure of a computer",
                    "The process of storing database records",
                    "The design of a computer network"
                ],
                "Python syntax defines the rules and structure "
                "used to write valid Python programs."
            )

        else:

            add_question(
                "Why must Python code follow correct syntax?",
                "Python uses syntax rules to interpret and execute instructions correctly",
                [
                    "Syntax automatically improves internet speed",
                    "Syntax replaces the need for variables",
                    "Syntax converts Python into a database"
                ],
                "Python interprets instructions according to its "
                "language syntax rules."
            )

    # -------------------------------------------------
    # INDENTATION
    # -------------------------------------------------

    if "indentation" in content:

        add_question(
            "How does Python use indentation?",
            "To define code blocks",
            [
                "To declare database tables",
                "To create variable data types",
                "To install external libraries"
            ],
            "Python uses indentation to identify code blocks "
            "such as those inside loops and conditional statements."
        )

        if difficulty != "Beginner":

            add_question(
                "What can happen if indentation is incorrect in Python?",
                "Python may raise an IndentationError or execute code in an unintended block",
                [
                    "Python automatically repairs every indentation error",
                    "The computer restarts automatically",
                    "All variables become strings"
                ],
                "Python relies on indentation to identify code blocks. "
                "Incorrect indentation can cause errors or change program structure."
            )

    # -------------------------------------------------
    # CASE SENSITIVITY
    # -------------------------------------------------

    if "case-sensitive" in content:

        add_question(
            "What does case-sensitive mean in Python?",
            "Uppercase and lowercase letters are treated differently",
            [
                "All variable names must be uppercase",
                "Python does not allow text values",
                "Variable names cannot contain letters"
            ],
            "Python distinguishes uppercase and lowercase characters. "
            "For example, age and Age are different variable names."
        )

    # -------------------------------------------------
    # VARIABLES
    # -------------------------------------------------

    if "variable" in content:

        add_question(
            "What is the primary purpose of a variable?",
            "To store a value that can be used in a program",
            [
                "To permanently delete program instructions",
                "To execute an operating system",
                "To connect a computer to the internet"
            ],
            "Variables are names associated with stored values "
            "that can be accessed and reused in a program."
        )

        if difficulty == "Beginner":

            add_question(
                "Which operator is commonly used to assign a value to a variable?",
                "=",
                [
                    "==",
                    "!=",
                    ">="
                ],
                "The assignment operator (=) assigns a value "
                "to a variable."
            )

        else:

            add_question(
                "What happens when Python executes age = 25?",
                "The variable age is assigned the integer value 25",
                [
                    "The variable age is deleted",
                    "The value 25 becomes a function",
                    "Python creates a database named age"
                ],
                "The assignment operator stores the value 25 "
                "in the variable named age."
            )

    # -------------------------------------------------
    # VARIABLE NAMING
    # -------------------------------------------------

    if "variable names" in content or "naming rules" in content:

        add_question(
            "Which is a valid Python variable name?",
            "student_age",
            [
                "student-age",
                "2student",
                "student age"
            ],
            "Python variable names can contain letters, numbers "
            "and underscores, but cannot begin with a number "
            "or contain spaces and hyphens."
        )

    # -------------------------------------------------
    # DATA TYPES
    # -------------------------------------------------

    if "data type" in content or "int" in content:

        add_question(
            "Which Python data type is used for whole numbers?",
            "int",
            [
                "str",
                "bool",
                "float"
            ],
            "The int data type represents integer values "
            "such as 10, 25 and 100."
        )

        add_question(
            "Which data type represents text in Python?",
            "str",
            [
                "int",
                "float",
                "bool"
            ],
            "The str data type represents text or strings."
        )

        if difficulty != "Beginner":

            add_question(
                "What is the data type of the value 5.4?",
                "float",
                [
                    "int",
                    "str",
                    "bool"
                ],
                "A number containing a decimal point is represented "
                "using the float data type."
            )

    # -------------------------------------------------
    # DYNAMIC TYPING
    # -------------------------------------------------

    if "dynamic typing" in content:

        add_question(
            "What does dynamic typing mean in Python?",
            "Variable types do not need to be explicitly declared before assignment",
            [
                "Every variable must be declared as an integer",
                "Python does not support different data types",
                "Variables cannot change their assigned values"
            ],
            "Python determines the type of a value at runtime, "
            "so explicit type declarations are generally unnecessary."
        )

    # -------------------------------------------------
    # PRACTICAL EXAMPLE
    # -------------------------------------------------

    if "age = 25" in content:

        add_question(
            "What is the value stored in age after executing age = 25?",
            "25",
            [
                "age",
                '"25"',
                "True"
            ],
            "The assignment statement stores the integer value 25 "
            "in the variable age."
        )

    # -------------------------------------------------
    # CODE EXAMPLE
    # -------------------------------------------------

    if "print(type(height))" in content:

        add_question(
            "What does type(height) return when height = 5.4?",
            "The float data type",
            [
                "The integer data type",
                "The string data type",
                "The Boolean data type"
            ],
            "The value 5.4 is a decimal number, so Python "
            "identifies it as a float."
        )

    return questions


# =====================================================
# OFFLINE QUIZ GENERATOR
# =====================================================

def generate_offline_quiz(
    lesson_content,
    difficulty,
    total_questions
):

    question_bank = build_question_bank(
        lesson_content,
        difficulty
    )

    if len(question_bank) < total_questions:

        raise ValueError(
            f"Not enough lesson-specific questions available. "
            f"Found {len(question_bank)}, "
            f"but {total_questions} were requested. "
            "Add more detailed lesson content."
        )

    selected_questions = random.sample(
        question_bank,
        total_questions
    )

    for question in selected_questions:

        random.shuffle(question["options"])

    return selected_questions


# =====================================================
# VALIDATE GENERATED QUESTIONS
# =====================================================

def validate_questions(questions, total_questions):

    if not isinstance(questions, list):
        raise ValueError("Questions must be a list")

    if len(questions) != total_questions:
        raise ValueError(
            "Incorrect number of questions generated"
        )

    seen_questions = set()

    for question in questions:

        required_fields = [
            "question",
            "options",
            "correct_answer",
            "explanation"
        ]

        if not isinstance(question, dict):
            raise ValueError("Each question must be an object")

        if not all(key in question for key in required_fields):
            raise ValueError("Invalid question structure")

        if not isinstance(question["question"], str):
            raise ValueError("Question must be text")

        if not question["question"].strip():
            raise ValueError("Question cannot be empty")

        if not isinstance(question["options"], list):
            raise ValueError("Options must be a list")

        if len(question["options"]) != 4:
            raise ValueError("Each question must have four options")

        if not all(isinstance(option, str) for option in question["options"]):
            raise ValueError("All options must be text")

        if len(set(question["options"])) != 4:
            raise ValueError("Options must be unique")

        if question["correct_answer"] not in question["options"]:
            raise ValueError("Correct answer must match one option")

        if not question["explanation"].strip():
            raise ValueError("Explanation cannot be empty")

        normalized = question["question"].strip().lower()

        if normalized in seen_questions:
            raise ValueError("Duplicate questions detected")

        seen_questions.add(normalized)

    return questions


# =====================================================
# MAIN AI QUIZ GENERATOR
# =====================================================

def generate_quiz(
    lesson_content,
    difficulty="Beginner",
    total_questions=5
):

    if not lesson_content:
        raise ValueError("Lesson content cannot be empty")

    if not 1 <= total_questions <= 20:
        raise ValueError(
            "Total questions must be between 1 and 20"
        )

    allowed_difficulties = [
        "Beginner",
        "Intermediate",
        "Advanced"
    ]

    if difficulty not in allowed_difficulties:
        raise ValueError("Invalid difficulty level")

    system_prompt = """
    You are an expert AI educational assessment assistant.

    Generate high-quality multiple-choice questions
    using ONLY the supplied lesson content.

    Requirements:

    1. Test actual technical concepts.
    2. Avoid generic or meaningless questions.
    3. Include practical programming scenarios.
    4. Generate exactly four unique options.
    5. Provide only one correct answer.
    6. Provide a technically accurate explanation.
    7. Avoid repeating questions.
    8. Never invent information outside the lesson.
    9. Return valid JSON only.

    Required format:

    {
        "questions": [
            {
                "question": "Question text",
                "options": [
                    "Option A",
                    "Option B",
                    "Option C",
                    "Option D"
                ],
                "correct_answer": "Option A",
                "explanation": "Explanation"
            }
        ]
    }
    """

    user_prompt = f"""
    Generate exactly {total_questions} multiple-choice questions.

    Difficulty: {difficulty}

    LESSON CONTENT:

    {json.dumps(normalize_lesson_content(lesson_content), indent=2)}

    Difficulty guidelines:

    Beginner:
    Definitions, fundamental concepts and basic understanding.

    Intermediate:
    Practical applications, code interpretation and relationships
    between concepts.

    Advanced:
    Problem-solving, code analysis and practical scenarios.

    Return JSON only.
    """

    try:

        response = ai_service.generate_response(
            system_prompt=system_prompt,
            user_prompt=user_prompt,
            temperature=0.7
        )

        response = response.strip()

        response = re.sub(
            r"^```(?:json)?\s*|\s*```$",
            "",
            response
        )

        quiz = json.loads(response)

        questions = validate_questions(
            quiz.get("questions", []),
            total_questions
        )

        return questions

    except Exception as error:

        print(
            "AI quiz generation unavailable. "
            f"Using rule-based fallback: {error}"
        )

        questions = generate_offline_quiz(
            lesson_content=lesson_content,
            difficulty=difficulty,
            total_questions=total_questions
        )

        return validate_questions(
            questions,
            total_questions
        )