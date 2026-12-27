
import os
import json
import urllib.request
import urllib.error
import re


class AIService:

    def __init__(self):

        self.api_key = os.getenv("AI_API_KEY")

        self.base_url = os.getenv(
            "AI_BASE_URL",
            "https://api.openai.com/v1/chat/completions"
        )

        self.model = os.getenv(
            "AI_MODEL",
            "gpt-4o-mini"
        )

    def is_available(self):
        return bool(self.api_key)

    def generate_response(
        self,
        system_prompt,
        user_prompt,
        temperature=0.7
    ):

        # Use offline mode when no API key exists
        if not self.is_available():
            return self.offline_response(
                system_prompt,
                user_prompt
            )

        payload = {
            "model": self.model,
            "messages": [
                {
                    "role": "system",
                    "content": system_prompt
                },
                {
                    "role": "user",
                    "content": user_prompt
                }
            ],
            "temperature": temperature
        }

        request = urllib.request.Request(
            self.base_url,
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {self.api_key}"
            },
            method="POST"
        )

        try:

            with urllib.request.urlopen(
                request,
                timeout=60
            ) as response:

                result = json.loads(
                    response.read().decode("utf-8")
                )

                return result["choices"][0]["message"]["content"]

        except urllib.error.HTTPError as error:

            error_details = error.read().decode(
                "utf-8",
                errors="replace"
            )

            raise RuntimeError(
                f"AI provider error ({error.code}): "
                f"{error_details}"
            ) from error

        except urllib.error.URLError as error:

            raise RuntimeError(
                f"Could not connect to AI provider: {error.reason}"
            ) from error

    def offline_response(self, system_prompt, user_prompt):

        prompt = (
            system_prompt + "\n" + user_prompt
        ).lower()

        # --------------------------------
        # OFFLINE QUIZ GENERATOR
        # --------------------------------

        if "quiz" in prompt and (
            "questions" in prompt or "multiple-choice" in prompt
        ):

            match = re.search(
                r"(?:total_questions|number of questions|questions)\D{0,20}(\d+)",
                prompt
            )

            count = int(match.group(1)) if match else 5
            count = max(1, min(count, 20))

            questions = []

            for i in range(count):

                questions.append({
                    "question": (
                        f"Practice Question {i + 1}: "
                        "Which approach is most useful when learning a new technical concept?"
                    ),
                    "options": [
                        "Memorizing without understanding",
                        "Understanding the concept and practising examples",
                        "Skipping practical exercises",
                        "Avoiding revision"
                    ],
                    "correct_answer": (
                        "Understanding the concept and practising examples"
                    ),
                    "explanation": (
                        "Understanding concepts and practising examples "
                        "helps learners apply their knowledge."
                    )
                })

            return json.dumps({
                "questions": questions
            })

        # --------------------------------
        # OFFLINE ANSWER EVALUATOR
        # --------------------------------

        if "evaluate" in prompt or "learner_answer" in prompt:

            return json.dumps({
                "score": 5,
                "max_score": 10,
                "result": "Partially Correct",
                "strengths": [
                    "You attempted the question."
                ],
                "mistakes": [
                    "The answer needs more explanation and supporting details."
                ],
                "feedback": (
                    "This is a basic offline evaluation. "
                    "Your answer needs more relevant details."
                ),
                "improvement_suggestion": (
                    "Review the lesson and include a clear definition "
                    "and a practical example."
                )
            })

        # --------------------------------
        # OFFLINE AI TUTOR
        # --------------------------------

        return (
            "Welcome to your AI Learning Tutor!\n\n"
            "You are currently using Offline Development Mode.\n\n"
            "Here is a simple explanation to help you learn:\n\n"
            "1. Start by understanding the basic definition of the concept.\n"
            "2. Learn its important components and how they work.\n"
            "3. Study a practical example.\n"
            "4. Practise applying the concept yourself.\n\n"
            "For a more detailed, topic-specific explanation, "
            "configure an AI provider API key to enable Live AI Mode.\n\n"
            "Keep learning and practising!"
        )


# Shared AI service instance
ai_service = AIService()
