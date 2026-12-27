from ai.ai_service import ai_service


def ask_ai_tutor(
    question,
    lesson_context="",
    conversation_history=None,
    learner_level="Beginner"
):
    """
    AI Tutor that explains concepts and answers learner questions.
    """

    system_prompt = f"""
    You are an intelligent AI tutor inside GenAI Career Hub.

    Your role is to help learners understand technical concepts.

    Learner level: {learner_level}

    Guidelines:
    1. Explain concepts in simple language.
    2. Use practical examples.
    3. Provide code examples when relevant.
    4. Break complex topics into smaller steps.
    5. Encourage learners to think independently.
    6. Use the provided lesson context when relevant.
    7. Never invent information when uncertain.
    8. Keep answers educational and structured.

    Lesson context:
    {lesson_context}
    """

    messages = []

    if conversation_history:
        messages.extend(conversation_history[-10:])

    messages.append({
        "role": "user",
        "content": question
    })

    # Convert conversation into a single prompt
    conversation = "\n".join(
        f"{message['role']}: {message['content']}"
        for message in messages
    )

    response = ai_service.generate_response(
        system_prompt=system_prompt,
        user_prompt=conversation,
        temperature=0.7
    )

    return {
        "question": question,
        "answer": response,
        "learner_level": learner_level
    }