import json
from ai.ai_service import ai_service


def evaluate_answer(
    question,
    expected_answer,
    learner_answer,
    lesson_context=""
):
    """
    Evaluate a learner's descriptive answer using AI.
    """

    system_prompt = """
    You are an experienced educational evaluator.

    Evaluate the learner's answer fairly.

    Consider:
    - Conceptual understanding
    - Technical accuracy
    - Completeness
    - Relevance

    Return valid JSON only:

    {
        "score": 0,
        "max_score": 10,
        "result": "Correct / Partially Correct / Incorrect",
        "strengths": [],
        "mistakes": [],
        "feedback": "",
        "improvement_suggestion": ""
    }
    """

    user_prompt = f"""
    Question:
    {question}

    Expected Answer:
    {expected_answer}

    Learner Answer:
    {learner_answer}

    Lesson Context:
    {lesson_context}

    Evaluate the learner's answer out of 10.

    Provide constructive feedback.
    """

    response = ai_service.generate_response(
        system_prompt=system_prompt,
        user_prompt=user_prompt,
        temperature=0.2
    )

    try:
        result = json.loads(response)

        score = result.get("score")

        if isinstance(score, bool) or not isinstance(score, (int, float)):
            raise ValueError("Score must be numeric")

        if not 0 <= score <= 10:
            raise ValueError("Score must be between 0 and 10")

        if result.get("max_score") != 10:
            raise ValueError("Maximum score must be 10")

        required_fields = [
            "result",
            "strengths",
            "mistakes",
            "feedback",
            "improvement_suggestion"
        ]

        for field in required_fields:
            if field not in result:
                raise ValueError(f"Missing field: {field}")

        return result

    except (json.JSONDecodeError, ValueError) as error:
        raise RuntimeError(
            f"Answer evaluation returned invalid data: {error}"
        ) from error