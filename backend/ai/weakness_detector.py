from collections import defaultdict


def detect_weak_areas(attempts):
    """
    Identify learner weaknesses based on quiz performance.

    Each attempt should contain:
    {
        "topic_name": "Python Loops",
        "is_correct": False
    }
    """

    topic_performance = defaultdict(
        lambda: {
            "total_attempts": 0,
            "incorrect_attempts": 0
        }
    )

    # Analyze learner performance
    for attempt in attempts:

        topic = attempt.get("topic_name")

        if not topic:
            continue

        performance = topic_performance[topic]

        performance["total_attempts"] += 1

        if not attempt.get("is_correct", False):
            performance["incorrect_attempts"] += 1

    weak_areas = []

    # Calculate weakness scores
    for topic, performance in topic_performance.items():

        total = performance["total_attempts"]
        incorrect = performance["incorrect_attempts"]

        weakness_score = round(
            (incorrect / total) * 100,
            2
        )

        if weakness_score >= 70:
            level = "High"
            suggestion = (
                "Revisit the lesson and practise additional questions."
            )

        elif weakness_score >= 40:
            level = "Medium"
            suggestion = (
                "Revise important concepts and practise more questions."
            )

        else:
            level = "Low"
            suggestion = (
                "Continue practising to strengthen your understanding."
            )

        weak_areas.append({
            "topic_name": topic,
            "total_attempts": total,
            "incorrect_attempts": incorrect,
            "weakness_score": weakness_score,
            "weakness_level": level,
            "improvement_suggestion": suggestion
        })

    # Show highest weaknesses first
    weak_areas.sort(
        key=lambda item: item["weakness_score"],
        reverse=True
    )

    return weak_areas