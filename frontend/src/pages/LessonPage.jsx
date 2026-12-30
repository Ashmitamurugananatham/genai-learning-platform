import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './LessonPage.css'

import {
  getCareers,
  getLearningModules,
  getLessonDetails,
  askAITutor,
  generateAIQuiz,
  submitAIQuiz
} from '../services/api'

const STUDY_TIME = 1 * 60 * 1000
const LEARNER_USER_ID = 1

const roleNames = {
  'genai-engineer': 'GenAI Engineer',
  'llm-engineer': 'LLM Engineer',
  'ai-agent-developer': 'AI Agent Developer',
  'ml-engineer': 'Machine Learning Engineer',
  'ai-application-developer': 'AI Application Developer',
  'mlops-engineer': 'MLOps Engineer'
}

let careersCache = null

const modulesCache = new Map()
const lessonsCache = new Map()

async function getCachedCareers() {
  if (!careersCache) {
    careersCache = getCareers()
  }

  try {
    return await careersCache
  } catch (error) {
    careersCache = null
    throw error
  }
}

async function getCachedModules(careerId) {
  if (!modulesCache.has(careerId)) {
    modulesCache.set(careerId, getLearningModules(careerId))
  }

  try {
    return await modulesCache.get(careerId)
  } catch (error) {
    modulesCache.delete(careerId)
    throw error
  }
}

async function getCachedLesson(careerId, moduleId, topicIndex) {
  const cacheKey = `${careerId}-${moduleId}-${topicIndex}`

  if (!lessonsCache.has(cacheKey)) {
    lessonsCache.set(
      cacheKey,
      getLessonDetails(careerId, moduleId, topicIndex)
    )
  }

  try {
    return await lessonsCache.get(cacheKey)
  } catch (error) {
    lessonsCache.delete(cacheKey)
    throw error
  }
}

function LessonPage() {
  const { roleId, moduleId, topicIndex } = useParams()

  const roleName = roleNames[roleId]
  const routeKey = `${roleId}-${moduleId}-${topicIndex}`

  const [pageData, setPageData] = useState(null)

  const [error, setError] = useState({
    key: '',
    message: ''
  })

  const [isCompleted, setIsCompleted] = useState(false)

  // AI Tutor states
  const [tutorQuestion, setTutorQuestion] = useState('')
  const [tutorMessages, setTutorMessages] = useState([])
  const [isTutorLoading, setIsTutorLoading] = useState(false)
  const [tutorError, setTutorError] = useState('')

  // AI Quiz states
  const [quiz, setQuiz] = useState(null)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [quizResult, setQuizResult] = useState(null)
  const [isQuizLoading, setIsQuizLoading] = useState(false)
  const [isQuizSubmitting, setIsQuizSubmitting] = useState(false)
  const [quizError, setQuizError] = useState('')

  // Fetch lesson content
  useEffect(() => {
    let cancelled = false

    async function fetchLesson() {
      try {
        if (!roleName) {
          throw new Error('Invalid career path.')
        }

        const careers = await getCachedCareers()

        const selectedCareer = careers.find(
          career =>
            career.career_name.trim().toLowerCase() ===
            roleName.trim().toLowerCase()
        )

        if (!selectedCareer) {
          throw new Error('Career not found.')
        }

        const careerId = selectedCareer.career_id

        const moduleData = await getCachedModules(careerId)

        const selectedModule = moduleData.find(
          module => String(module.id) === String(moduleId)
        )

        if (!selectedModule) {
          throw new Error('Learning module not found.')
        }

        const lessonData = await getCachedLesson(
          careerId,
          moduleId,
          topicIndex
        )

        if (!cancelled) {
          setPageData({
            key: routeKey,
            roleId,
            careerId,
            moduleId,
            topicIndex: Number(topicIndex),
            modules: moduleData,

            lesson: {
              ...lessonData,
              moduleTitle: selectedModule.title,
              level: selectedModule.level
            }
          })

          setError({
            key: '',
            message: ''
          })
        }
      } catch (err) {
        if (!cancelled) {
          setError({
            key: routeKey,
            message: err.message || 'Unable to load lesson content.'
          })
        }
      }
    }

    fetchLesson()

    return () => {
      cancelled = true
    }
  }, [routeKey, roleName, roleId, moduleId, topicIndex])

  // Reset Tutor and Quiz when lesson changes
  useEffect(() => {
    setTutorQuestion('')
    setTutorMessages([])
    setTutorError('')

    setQuiz(null)
    setSelectedAnswers({})
    setQuizResult(null)
    setQuizError('')
  }, [routeKey])

  // Automatically mark lesson completed after one minute
  useEffect(() => {
    if (!pageData || pageData.key !== routeKey) {
      return
    }

    const storageKey = `learning-progress-${pageData.roleId}`
    const topicKey = `${pageData.moduleId}-${pageData.topicIndex}`

    let savedProgress = {}

    try {
      savedProgress = JSON.parse(
        localStorage.getItem(storageKey) || '{}'
      )
    } catch {
      savedProgress = {}
    }

    if (savedProgress[topicKey]) {
      setIsCompleted(true)
      return
    }

    setIsCompleted(false)

    const startTime = Date.now()

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime

      if (elapsed >= STUDY_TIME) {
        clearInterval(timer)

        try {
          const currentProgress = JSON.parse(
            localStorage.getItem(storageKey) || '{}'
          )

          currentProgress[topicKey] = true

          localStorage.setItem(
            storageKey,
            JSON.stringify(currentProgress)
          )

          setIsCompleted(true)
        } catch {
          console.error('Unable to save learning progress.')
        }
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [pageData, routeKey])

  const lesson = pageData?.lesson

  // Ask AI Tutor
  async function handleAskTutor(event) {
    event.preventDefault()

    const question = tutorQuestion.trim()

    if (!question || isTutorLoading) {
      return
    }

    if (!lesson?.lesson_id) {
      setTutorError('Lesson ID is missing. Please reload the lesson.')
      return
    }

    setTutorError('')
    setIsTutorLoading(true)

    try {
      const conversationHistory = tutorMessages.map(message => ({
        role: message.role,
        content: message.content
      }))

      const result = await askAITutor({
        question,
        lesson_id: lesson.lesson_id,
        learner_level: lesson.level || 'Beginner',
        conversation_history: conversationHistory
      })

      const answer = result?.data?.answer

      if (!answer) {
        throw new Error('The AI Tutor did not return an answer.')
      }

      setTutorMessages(previous => [
        ...previous,
        { role: 'user', content: question },
        { role: 'assistant', content: answer }
      ])

      setTutorQuestion('')
    } catch (err) {
      setTutorError(
        err.message || 'Unable to connect to AI Tutor.'
      )
    } finally {
      setIsTutorLoading(false)
    }
  }

  // Generate AI Quiz
  async function handleGenerateQuiz() {
    if (isQuizLoading || !lesson?.lesson_id) {
      return
    }

    const actualModuleId =
      lesson.module_id ??
      lesson.moduleId ??
      lesson.sourceModuleId ??
      pageData.moduleId

    setIsQuizLoading(true)
    setQuizError('')
    setQuiz(null)
    setQuizResult(null)
    setSelectedAnswers({})

    try {
      const result = await generateAIQuiz({
        user_id: LEARNER_USER_ID,
        career_id: Number(pageData.careerId),
        module_id: Number(actualModuleId),
        lesson_id: Number(lesson.lesson_id),
        difficulty: lesson.level || 'Beginner',
        total_questions: 5
      })

      if (!result?.success || !result?.questions?.length) {
        throw new Error('Unable to generate quiz questions.')
      }

      setQuiz(result)
    } catch (err) {
      console.error('AI Quiz Error:', err)

      setQuizError(
        err.message || 'Unable to generate AI Quiz.'
      )
    } finally {
      setIsQuizLoading(false)
    }
  }

  // Select answer
  function handleSelectAnswer(questionId, answer) {
    if (quizResult) {
      return
    }

    setSelectedAnswers(previous => ({
      ...previous,
      [questionId]: answer
    }))
  }

  // Submit AI Quiz
  async function handleSubmitQuiz() {
    if (!quiz || isQuizSubmitting) {
      return
    }

    if (
      quiz.questions.some(
        question => !selectedAnswers[question.question_id]
      )
    ) {
      setQuizError('Please answer all questions before submitting.')
      return
    }

    setQuizError('')
    setIsQuizSubmitting(true)

    try {
      const answers = quiz.questions.map(question => ({
        question_id: question.question_id,
        answer: selectedAnswers[question.question_id]
      }))

      const result = await submitAIQuiz({
        user_id: LEARNER_USER_ID,
        quiz_id: quiz.quiz_id,
        answers
      })

      if (!result?.success) {
        throw new Error('Unable to submit quiz.')
      }

      setQuizResult(result)
    } catch (err) {
      setQuizError(
        err.message || 'Unable to submit quiz.'
      )
    } finally {
      setIsQuizSubmitting(false)
    }
  }

  // Lesson loading errors
  if (error.key === routeKey && error.message) {
    return (
      <div className="lesson-page">
        <div className="lesson-section">
          <h1>Unable to Load Lesson</h1>
          <p>{error.message}</p>

          <Link to={`/role/${roleId}/learning`}>
            Back to Learning Curriculum
          </Link>
        </div>
      </div>
    )
  }

  if (!pageData || pageData.key !== routeKey) {
    return null
  }

  const currentModule = pageData.modules.find(
    module => String(module.id) === String(pageData.moduleId)
  )

  if (!currentModule) {
    return null
  }

  const displayRoleId = pageData.roleId
  const displayModuleId = pageData.moduleId
  const currentIndex = pageData.topicIndex

  const hasPrevious = currentIndex > 0

  const hasNext =
    currentIndex < currentModule.topics.length - 1

  const previousLink =
    `/role/${displayRoleId}/learning/${displayModuleId}/${currentIndex - 1}`

  const nextLink =
    `/role/${displayRoleId}/learning/${displayModuleId}/${currentIndex + 1}`

  return (
    <div className="lesson-page">

      {/* Lesson Header */}
      <div className="lesson-header">
        <Link
          to={`/role/${displayRoleId}/learning`}
          className="learning-back-button"
        >
          ← Back to Learning Curriculum
        </Link>

        <span className="learning-label">
          {lesson.moduleTitle}
        </span>

        <h1>{lesson.title}</h1>

        <p>{lesson.level} Learning Lesson</p>
      </div>

      {/* Lesson Content */}
      <div className="lesson-content">

        <section className="lesson-section">
          <h2>Introduction</h2>
          <p>{lesson.introduction}</p>
        </section>

        <section className="lesson-section">
          <h2>Detailed Explanation</h2>

          {(lesson.explanation || '').split('\n\n').map(
            (paragraph, index) => (
              <p key={index}>{paragraph}</p>
            )
          )}
        </section>

        <section className="lesson-section">
          <h2>Key Concepts to Remember</h2>

          <ul>
            {(lesson.keyPoints || []).map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="lesson-section">
          <h2>Practical Example</h2>

          <div className="lesson-highlight">
            <p>{lesson.example}</p>
          </div>
        </section>

        {lesson.codeExample && (
          <section className="lesson-section">
            <h2>Code Example</h2>

            <pre>
              <code>{lesson.codeExample}</code>
            </pre>
          </section>
        )}

        <section className="lesson-section">
          <h2>Interview Questions and Answers</h2>

          {(lesson.interview || []).map((item, index) => (
            <div className="lesson-question" key={index}>
              <h3>
                Q{index + 1}. {item.question}
              </h3>

              <p>{item.answer}</p>
            </div>
          ))}
        </section>

        <section className="lesson-section">
          <h2>Practice Exercise</h2>

          <div className="lesson-highlight">
            <p>{lesson.exercise}</p>
          </div>
        </section>

        {/* AI Tutor */}
        <section
          className="lesson-section"
          style={{
            border: '1px solid #d8c9ff',
            borderRadius: '14px',
            padding: '25px',
            marginTop: '25px'
          }}
        >
          <h2>🤖 AI Tutor</h2>

          <p>
            Have doubts about this lesson? Ask your AI Tutor
            and get explanations with practical examples.
          </p>

          <div
            style={{
              marginTop: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}
          >
            {tutorMessages.map((message, index) => (
              <div
                key={index}
                style={{
                  padding: '15px',
                  borderRadius: '10px',
                  background:
                    message.role === 'user' ? '#eee7ff' : '#f5f5f7',
                  alignSelf:
                    message.role === 'user' ? 'flex-end' : 'stretch',
                  maxWidth:
                    message.role === 'user' ? '85%' : '100%'
                }}
              >
                <strong>
                  {message.role === 'user' ? 'You' : 'AI Tutor'}
                </strong>

                <p
                  style={{
                    whiteSpace: 'pre-wrap',
                    marginBottom: 0,
                    marginTop: '8px'
                  }}
                >
                  {message.content}
                </p>
              </div>
            ))}
          </div>

          {isTutorLoading && (
            <p style={{ marginTop: '15px' }}>
              AI Tutor is thinking...
            </p>
          )}

          {tutorError && (
            <p style={{ color: '#d32f2f', marginTop: '15px' }}>
              {tutorError}
            </p>
          )}

          <form
            onSubmit={handleAskTutor}
            style={{
              display: 'flex',
              gap: '10px',
              marginTop: '20px',
              flexWrap: 'wrap'
            }}
          >
            <input
              type="text"
              value={tutorQuestion}
              onChange={event =>
                setTutorQuestion(event.target.value)
              }
              placeholder="Ask anything about this lesson..."
              disabled={isTutorLoading}
              style={{
                flex: '1',
                minWidth: '200px',
                padding: '13px',
                border: '1px solid #ccc',
                borderRadius: '8px',
                fontSize: '15px'
              }}
            />

            <button
              type="submit"
              disabled={isTutorLoading || !tutorQuestion.trim()}
              style={{
                padding: '13px 24px',
                border: 'none',
                borderRadius: '8px',
                background: '#7042c5',
                color: 'white',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              {isTutorLoading ? 'Thinking...' : 'Ask AI Tutor'}
            </button>
          </form>
        </section>

        {/* AI Quiz Generator */}
        <section className="lesson-quiz-section">

          <h2>📝 Test Your Knowledge</h2>

          <p>
            Test your understanding with questions generated
            from this lesson.
          </p>

          {!quiz && (
            <button
              onClick={handleGenerateQuiz}
              disabled={isQuizLoading}
            >
              {isQuizLoading ? 'Generating Quiz...' : 'Generate AI Quiz'}
            </button>
          )}

          {quizError && (
            <p className="quiz-error">
              {quizError}
            </p>
          )}

          {quiz && (
            <div className="quiz-content">
              <h3>{quiz.quiz_title}</h3>

              <p>
                Answer all {quiz.total_questions} questions.
              </p>

              {quiz.questions.map((question, index) => (
                <div
                  key={question.question_id}
                  className="quiz-question-card"
                >
                  <h3>
                    Q{index + 1}. {question.question}
                  </h3>

                  <div className="quiz-options">
                    {question.options.map((option, optionIndex) => (
                      <label
                        key={optionIndex}
                        className="quiz-option"
                      >
                        <input
                          type="radio"
                          name={`question-${question.question_id}`}
                          value={option}
                          checked={
                            selectedAnswers[question.question_id] === option
                          }
                          disabled={Boolean(quizResult)}
                          onChange={() =>
                            handleSelectAnswer(
                              question.question_id,
                              option
                            )
                          }
                        />

                        <span>{option}</span>
                      </label>
                    ))}
                  </div>

                  {quizResult && (
                    <div className="quiz-answer-result">
                      {(() => {
                        const answerResult =
                          (quizResult.answer_results || []).find(
                            item =>
                              item.question_id === question.question_id
                          )

                        if (!answerResult) return null

                        return (
                          <>
                            <p
                              className={
                                answerResult.is_correct
                                  ? 'quiz-correct'
                                  : 'quiz-incorrect'
                              }
                            >
                              {answerResult.is_correct
                                ? '✓ Correct Answer'
                                : '✗ Incorrect Answer'}
                            </p>

                            <p>
                              <strong>Correct answer:</strong>{' '}
                              {answerResult.correct_answer}
                            </p>

                            {answerResult.explanation && (
                              <p>
                                <strong>Explanation:</strong>{' '}
                                {answerResult.explanation}
                              </p>
                            )}
                          </>
                        )
                      })()}
                    </div>
                  )}
                </div>
              ))}

              {!quizResult && (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={isQuizSubmitting}
                >
                  {isQuizSubmitting ? 'Submitting...' : 'Submit Quiz'}
                </button>
              )}
            </div>
          )}

          {/* Quiz Result */}
          {quizResult && (
            <div className="quiz-result-card">
              <h2>Quiz Completed!</h2>

              <h1>
                {quizResult.correct_answers} / {quizResult.total_questions}
              </h1>

              <p>
                Score: {quizResult.score}%
              </p>

              <button
                onClick={handleGenerateQuiz}
                disabled={isQuizLoading}
              >
                {isQuizLoading ? 'Generating...' : 'Try Another Quiz'}
              </button>
            </div>
          )}

        </section>

      </div>

      {/* Previous and Next Navigation */}
      <div className="lesson-navigation">
        {hasPrevious ? (
          <Link
            to={previousLink}
            className="lesson-nav-button"
          >
            ← Previous Lesson
          </Link>
        ) : (
          <span />
        )}

        {hasNext && (
          <Link
            to={nextLink}
            className="lesson-nav-button"
          >
            Next Lesson →
          </Link>
        )}
      </div>

    </div>
  )
}

export default LessonPage