

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLessonContent } from '../data/lessonContent'
import { learningModules } from '../data/learningModules'

const STUDY_TIME = 1 * 60 * 1000

function LessonPage() {
  const { roleId, moduleId, topicIndex } = useParams()

  const lesson = getLessonContent(
    roleId,
    moduleId,
    topicIndex
  )

  const topicKey = `${moduleId}-${topicIndex}`

  const [isCompleted, setIsCompleted] = useState(false)

  const modules = learningModules[roleId] || []

  const currentModule = modules.find(
    module => String(module.id) === String(moduleId)
  )

  useEffect(() => {
    const storageKey = `learning-progress-${roleId}`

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
  }, [roleId, topicKey])

  if (!lesson || !currentModule) {
    return (
      <div className="lesson-page">
        <h1>Lesson Not Found</h1>
        <Link to={`/role/${roleId}/learning`}>
          Back to Learning Curriculum
        </Link>
      </div>
    )
  }

  const currentIndex = Number(topicIndex)

  const hasPrevious = currentIndex > 0

  const hasNext =
    currentIndex < currentModule.topics.length - 1

  const previousLink =
    `/role/${roleId}/learning/${moduleId}/${currentIndex - 1}`

  const nextLink =
    `/role/${roleId}/learning/${moduleId}/${currentIndex + 1}`

  return (
    <div className="lesson-page">

      <div className="lesson-header">
        <Link
          to={`/role/${roleId}/learning`}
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

      <div className="lesson-content">

        <section className="lesson-section">
          <h2>Introduction</h2>
          <p>{lesson.introduction}</p>
        </section>

        <section className="lesson-section">
          <h2>Detailed Explanation</h2>

          {lesson.explanation.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>

        <section className="lesson-section">
          <h2>Key Concepts to Remember</h2>

          <ul>
            {lesson.keyPoints.map((point, index) => (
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

          {lesson.interview.map((item, index) => (
            <div className="lesson-question" key={index}>
              <h3>Q{index + 1}. {item.question}</h3>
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

      </div>

      <div className="lesson-navigation">

        {hasPrevious ? (
          <Link to={previousLink} className="lesson-nav-button">
            ← Previous Lesson
          </Link>
        ) : (
          <span />
        )}

        {hasNext && (
          <Link to={nextLink} className="lesson-nav-button">
            Next Lesson →
          </Link>
        )}

      </div>

    </div>
  )
}

export default LessonPage
