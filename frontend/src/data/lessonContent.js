
import { learningModules } from './learningModules.js'

// Detailed lesson content is stored by role, module and topic.
// Any topic without a custom lesson receives a structured starter lesson.

const detailedLessons = {
  'genai-engineer': {
    3: {
      0: {
        introduction:
          'A Large Language Model (LLM) is an artificial intelligence model trained on large amounts of text and other data to understand and generate language.',
        explanation: `LLMs learn statistical patterns, relationships and structures from training data. They use these learned patterns to predict the next token in a sequence.

When a user enters a prompt, the model processes the input as tokens and generates an output one token at a time.

Modern LLMs commonly use Transformer architectures and attention mechanisms to understand relationships between tokens.`,
        keyPoints: [
          'LLM stands for Large Language Model.',
          'LLMs are trained on large datasets.',
          'They process text as tokens.',
          'They generate responses through next-token prediction.',
          'Many modern LLMs use Transformer architecture.',
          'LLMs can perform summarization, translation, reasoning-like tasks and code generation.'
        ],
        example:
          'A user asks an AI assistant to summarize a long document. The LLM processes the input and generates a shorter version containing the important information.',
        interview: [
          {
            question: 'What is an LLM?',
            answer:
              'An LLM is a Large Language Model trained on large datasets to understand and generate human language. It predicts the next token based on the context provided.'
          },
          {
            question: 'What are some examples of LLMs?',
            answer:
              'GPT models from OpenAI, Gemini models from Google, Claude models from Anthropic and Llama models from Meta.'
          },
          {
            question: 'What are the applications of LLMs?',
            answer:
              'LLMs are used for text generation, summarization, question answering, translation, coding assistance and conversational AI.'
          }
        ],
        exercise:
          'Explain what an LLM is in your own words. Then identify three real-world applications of LLMs.'
      }
    }
  }
}

function createStarterLesson(roleId, module, topic, topicIndex) {
  return {
    title: topic,

    introduction:
      `${topic} is an important concept in ${module.title}. It helps learners understand the technical foundations required for the ${module.title} learning module.`,

    explanation:
      `In this lesson, you will study ${topic} as part of ${module.title}.\n\nUnderstand the purpose of this concept, how it works, where it is used and how it connects with other concepts in this career path.\n\nFocus on the underlying technical principles and practise explaining them using simple examples.`,

    keyPoints: [
      `Understand the meaning and purpose of ${topic}.`,
      `Learn how ${topic} works.`,
      `Understand the important components of ${topic}.`,
      `Explore where ${topic} is used in real-world applications.`,
      `Understand how ${topic} connects with ${module.title}.`
    ],

    example:
      `Explore a practical example of ${topic} using the tools and technologies relevant to this module.`,

    codeExample: null,

    interview: [
      {
        question: `What is ${topic}?`,
        answer:
          `${topic} is a concept covered in ${module.title}. Explain its definition, purpose, working principles and practical applications.`
      },
      {
        question: `Why is ${topic} important?`,
        answer:
          `It is important because it helps developers understand and implement the concepts used in ${module.title}.`
      },
      {
        question: `Where is ${topic} used in real-world applications?`,
        answer:
          `Its applications depend on the problem being solved. Explain a relevant practical use case and how the concept contributes to the solution.`
      }
    ],

    exercise:
      `Write a short explanation of ${topic}. Include its purpose, working principles and one practical application.`,

    roleId,
    moduleId: module.id,
    topicIndex
  }
}

export function getLessonContent(roleId, moduleId, topicIndex) {
  const modules = learningModules[roleId]

  if (!modules) return null

  const module = modules.find(
    item => String(item.id) === String(moduleId)
  )

  if (!module) return null

  const topic = module.topics[Number(topicIndex)]

  if (!topic) return null

  const customLesson =
    detailedLessons[roleId]?.[module.id]?.[Number(topicIndex)]

  const starterLesson = createStarterLesson(
    roleId,
    module,
    topic,
    Number(topicIndex)
  )

  return {
    ...starterLesson,
    ...customLesson,
    title: topic,
    roleId,
    moduleId: module.id,
    topicIndex: Number(topicIndex),
    moduleTitle: module.title,
    level: module.level
  }
}
