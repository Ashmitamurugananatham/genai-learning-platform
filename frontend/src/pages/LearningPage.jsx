import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCareers, getLearningModules } from '../services/api'

const roleNames = {
  'genai-engineer': 'GenAI Engineer',
  'llm-engineer': 'LLM Engineer',
  'ai-agent-developer': 'AI Agent Developer',
  'ml-engineer': 'Machine Learning Engineer',
  'ai-application-developer': 'AI Application Developer',
  'mlops-engineer': 'MLOps Engineer'
}

function LearningPage() {
  const { roleId } = useParams()

  const roleName = roleNames[roleId] || 'Learning Modules'

  // Learning module states
  const [modules, setModules] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [expandedModule, setExpandedModule] = useState(null)

  // Load saved learning progress
  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(`learning-progress-${roleId}`) || '{}'
      )
    } catch {
      return {}
    }
  })

  // Fetch learning modules from PostgreSQL through FastAPI
  useEffect(() => {
    let cancelled = false

    async function fetchLearningModules() {
      try {
        setLoading(true)
        setError('')
        setModules([])

        // Get all careers
        const careers = await getCareers()

        // Find the selected career
        const selectedCareer = careers.find(
          career =>
            career.career_name.trim().toLowerCase() ===
            roleName.trim().toLowerCase()
        )

        if (!selectedCareer) {
          throw new Error('Career not found in database.')
        }

        // Fetch learning modules using career ID
        const data = await getLearningModules(
          selectedCareer.career_id
        )

        if (!Array.isArray(data)) {
          throw new Error('Invalid learning modules response.')
        }

        if (!cancelled) {
          setModules(data)
        }

      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load learning modules.')
        }

      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchLearningModules()

    return () => {
      cancelled = true
    }

  }, [roleName])

  // Load progress whenever the selected career changes
  useEffect(() => {
    try {
      const savedProgress = JSON.parse(
        localStorage.getItem(`learning-progress-${roleId}`) || '{}'
      )

      setCompletedTopics(
        savedProgress && typeof savedProgress === 'object'
          ? savedProgress
          : {}
      )
    } catch {
      setCompletedTopics({})
    }

    setExpandedModule(null)

  }, [roleId])

  // Save learning progress
  useEffect(() => {
    try {
      localStorage.setItem(
        `learning-progress-${roleId}`,
        JSON.stringify(completedTopics)
      )
    } catch {
      // Progress remains available during this page session.
    }
  }, [completedTopics, roleId])

  // Total learning topics
  const totalTopics = modules.reduce(
    (total, module) => total + module.topics.length,
    0
  )

  // Completed topic count
  const completedCount = modules.reduce(
    (total, module) =>
      total +
      module.topics.filter((_, index) =>
        completedTopics[`${module.id}-${index}`]
      ).length,
    0
  )

  // Overall progress
  const progress = totalTopics
    ? Math.round((completedCount / totalTopics) * 100)
    : 0

  // Individual module progress
  const getModuleProgress = module => {
    const completed = module.topics.filter((_, index) =>
      completedTopics[`${module.id}-${index}`]
    ).length

    return {
      completed,
      total: module.topics.length,
      percentage: module.topics.length
        ? Math.round(
            (completed / module.topics.length) * 100
          )
        : 0
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="learning-page">
        <div className="learning-header">
          <Link
            to={`/role/${roleId}`}
            className="learning-back-button"
          >
            ← Back to Career Overview
          </Link>

          <span className="learning-label">LEARNING PATH</span>

          <h1>{roleName}</h1>

          <p>Loading your learning curriculum...</p>
        </div>
      </div>
    )
  }

  // API error state
  if (error) {
    return (
      <div className="learning-page">
        <div className="learning-header">

          <Link
            to={`/role/${roleId}`}
            className="learning-back-button"
          >
            ← Back to Career Overview
          </Link>

          <h1>Unable to Load Learning Modules</h1>

          <p>{error}</p>

        </div>
      </div>
    )
  }

  // Empty learning modules state
  if (!modules.length) {
    return (
      <div className="learning-page">
        <div className="learning-header">

          <Link
            to={`/role/${roleId}`}
            className="learning-back-button"
          >
            ← Back to Career Overview
          </Link>

          <h1>No Learning Modules Available</h1>

          <p>Learning content is not available for this career yet.</p>

        </div>
      </div>
    )
  }

  return (
    <div className="learning-page">

      {/* Learning Header */}

      <div className="learning-header">

        <Link
          to={`/role/${roleId}`}
          className="learning-back-button"
        >
          ← Back to Career Overview
        </Link>

        <span className="learning-label">
          CAREER LEARNING PATH
        </span>

        <h1>{roleName}</h1>

        <p>
          Follow this structured curriculum and develop the
          technical skills required for your selected career.
        </p>

      </div>


      {/* Overall Progress */}

      <section className="learning-progress-card">

        <div className="learning-progress-top">

          <div>
            <h2>Your Learning Progress</h2>

            <p>Track your completed learning topics.</p>
          </div>

          <strong>{progress}%</strong>

        </div>

        <div className="learning-progress-track">

          <div
            className="learning-progress-fill"
            style={{ width: `${progress}%` }}
          />

        </div>

        <div className="learning-progress-bottom">

          <span>
            {completedCount} of {totalTopics} topics completed
          </span>

          <span>
            {modules.length} learning modules
          </span>

        </div>

        {progress === 100 && (
          <p className="learning-success">
            Congratulations! You have completed this learning path.
          </p>
        )}

      </section>


      {/* Curriculum Heading */}

      <div className="learning-section-heading">

        <div>
          <h2>Learning Curriculum</h2>

          <p>
            Explore each module and complete its topics.
          </p>
        </div>

      </div>


      {/* Learning Modules */}

      <div className="learning-modules-list">

        {modules.map((module, index) => {

          const isExpanded = expandedModule === module.id

          const moduleProgress = getModuleProgress(module)

          return (

            <section
              className="learning-module-card"
              key={module.database_module_id || module.id}
            >

              {/* Module Header */}

              <button
                type="button"
                className="learning-module-header"
                aria-expanded={isExpanded}
                onClick={() =>
                  setExpandedModule(
                    isExpanded ? null : module.id
                  )
                }
              >

                <div className="learning-module-number">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="learning-module-info">

                  <span className="learning-module-level">
                    {module.level}
                  </span>

                  <h3>{module.title}</h3>

                  <p>{module.description}</p>

                  <div className="learning-module-meta">

                    <span>{module.duration}</span>

                    <span>
                      {moduleProgress.completed}/
                      {moduleProgress.total} topics
                    </span>

                  </div>

                </div>

                <span className="learning-module-toggle">
                  {isExpanded ? '−' : '+'}
                </span>

              </button>


              {/* Module Progress */}

              <div className="learning-module-progress-track">

                <div
                  className="learning-module-progress-fill"
                  style={{
                    width: `${moduleProgress.percentage}%`
                  }}
                />

              </div>


              {/* Module Topics */}

              {isExpanded && (

                <div className="learning-topics">

                  <h4>Topics to Learn</h4>

                  {module.topics.map((topic, topicIndex) => {

                    const topicKey = `${module.id}-${topicIndex}`

                    const isCompleted = Boolean(
                      completedTopics[topicKey]
                    )

                    return (

                      <div
                        className="learning-topic-row"
                        key={topicKey}
                      >

                        <div
                          className={`learning-topic ${
                            isCompleted ? 'completed' : ''
                          }`}
                        >

                          <span className="learning-topic-check">
                            {isCompleted ? '✓' : ''}
                          </span>

                          <span className="learning-topic-name">
                            {topic}
                          </span>

                        </div>

                        <Link
                          to={`/role/${roleId}/learning/${module.id}/${topicIndex}`}
                          className="learning-topic-open"
                        >
                          {isCompleted
                            ? 'Completed ✓'
                            : 'Open Lesson →'}
                        </Link>

                      </div>

                    )

                  })}

                </div>

              )}

            </section>

          )

        })}

      </div>


      {/* Bottom Navigation */}

      <div className="learning-bottom-navigation">

        <Link
          to={`/role/${roleId}`}
          className="learning-back-button"
        >
          ← Back to Career Overview
        </Link>

      </div>

    </div>
  )
}

export default LearningPage