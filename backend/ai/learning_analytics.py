def calculate_learning_analytics(
    progress_records,
    quiz_attempts,
    weak_areas
):
    """
    Calculate personalized learning analytics
    for the learner dashboard.
    """

    # ==================================
    # 1. LEARNING PROGRESS
    # ==================================

    total_lessons = len(progress_records)

    completed_lessons = sum(
        1 for record in progress_records
        if record.get("completion_status") == "Completed"
    )

    overall_progress = round(
        (completed_lessons / total_lessons) * 100,
        2
    ) if total_lessons else 0

    # ==================================
    # 2. QUIZ PERFORMANCE
    # ==================================

    total_quizzes = len(quiz_attempts)

    scores = [
        float(attempt.get("score") or 0)
        for attempt in quiz_attempts
    ]

    average_score = round(
        sum(scores) / total_quizzes,
        2
    ) if total_quizzes else 0

    total_questions = sum(
        int(attempt.get("total_questions") or 0)
        for attempt in quiz_attempts
    )

    correct_answers = sum(
        int(attempt.get("correct_answers") or 0)
        for attempt in quiz_attempts
    )

    # ==================================
    # 3. WEAK AND STRONG AREAS
    # ==================================

    weak_topics = [
        area for area in weak_areas
        if area.get("weakness_level") in ["High", "Medium"]
    ]

    strong_topics = [
        area for area in weak_areas
        if area.get("weakness_level") == "Low"
    ]

    # ==================================
    # 4. LEARNING RECOMMENDATIONS
    # ==================================

    recommendations = []

    for area in weak_topics[:3]:

        recommendations.append({
            "topic": area["topic_name"],
            "priority": area["weakness_level"],
            "suggestion": area["improvement_suggestion"]
        })

    if not recommendations:
        recommendations.append({
            "topic": "Continue Learning",
            "priority": "Normal",
            "suggestion": (
                "Keep practising and complete your remaining lessons."
            )
        })

    # ==================================
    # 5. FINAL DASHBOARD RESPONSE
    # ==================================

    return {
        "learning_progress": {
            "total_lessons": total_lessons,
            "completed_lessons": completed_lessons,
            "overall_progress": overall_progress
        },

        "quiz_performance": {
            "total_quizzes_attempted": total_quizzes,
            "average_score": average_score,
            "total_questions": total_questions,
            "correct_answers": correct_answers
        },

        "learning_strengths": strong_topics,
        "learning_weaknesses": weak_topics,

        "recommendations": recommendations
    }