import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  getCareers,
  getLearningModules,
  getLessonDetails
} from '../services/api'

const STUDY_TIME = 1 * 60 * 1000

const roleNames = {
  'genai-engineer': 'GenAI Engineer',
  'llm-engineer': 'LLM Engineer',
  'ai-agent-developer': 'AI Agent Developer',
  'ml-engineer': 'Machine Learning Engineer',
  'ai-application-developer': 'AI Application Developer',
  'mlops-engineer': 'MLOps Engineer'
}


// Cache API responses to avoid unnecessary repeated requests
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
    modulesCache.set(
      careerId,
      getLearningModules(careerId)
    )
  }

  try {
    return await modulesCache.get(careerId)
  } catch (error) {
    modulesCache.delete(careerId)
    throw error
  }
}


async function getCachedLesson(
  careerId,
  moduleId,
  topicIndex
) {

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


  // Store the currently displayed lesson
  const [pageData, setPageData] = useState(null)

  const [error, setError] = useState({
    key: '',
    message: ''
  })

  const [isCompleted, setIsCompleted] = useState(false)


  // Fetch lesson content from PostgreSQL
  useEffect(() => {

    let cancelled = false

    async function fetchLesson() {

      try {

        if (!roleName) {
          throw new Error('Invalid career path.')
        }

        // Get career information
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


        // Get learning modules from cache
        const moduleData = await getCachedModules(careerId)

        const selectedModule = moduleData.find(
          module =>
            String(module.id) === String(moduleId)
        )

        if (!selectedModule) {
          throw new Error('Learning module not found.')
        }


        // Get individual lesson
        const lessonData = await getCachedLesson(
          careerId,
          moduleId,
          topicIndex
        )


        if (!cancelled) {

          setPageData({

            key: routeKey,

            roleId,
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


  // Automatically mark lesson completed after one minute
  useEffect(() => {

    // Start timer only when the requested lesson is displayed
    if (!pageData || pageData.key !== routeKey) {
      return
    }

    const storageKey = `learning-progress-${pageData.roleId}`

    const topicKey =
      `${pageData.moduleId}-${pageData.topicIndex}`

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


  // Display actual error if the requested lesson fails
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


  // Initial visit: no loading message or flashing screen
  if (!pageData) {
    return null
  }


  // Current displayed lesson
  const lesson = pageData.lesson

  const currentModule = pageData.modules.find(
    module =>
      String(module.id) === String(pageData.moduleId)
  )

  if (!currentModule) {
    return null
  }


  // Use displayed lesson information for navigation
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

              <p key={index}>
                {paragraph}
              </p>

            )
          )}

        </section>


        <section className="lesson-section">

          <h2>Key Concepts to Remember</h2>

          <ul>

            {(lesson.keyPoints || []).map((point, index) => (

              <li key={index}>
                {point}
              </li>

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