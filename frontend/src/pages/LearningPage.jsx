

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { learningModules } from '../data/learningModules'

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

  const modules = learningModules[roleId] || []
  const roleName = roleNames[roleId] || 'Learning Modules'

  const [expandedModule, setExpandedModule] = useState(null)

  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(`learning-progress-${roleId}`) || '{}'
      )
    } catch {
      return {}
    }
  })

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

  const totalTopics = modules.reduce(
    (total, module) => total + module.topics.length,
    0
  )

  const completedCount = Object.values(completedTopics).filter(
    Boolean
  ).length

  const progress = totalTopics
    ? Math.round((completedCount / totalTopics) * 100)
    : 0

  const getModuleProgress = module => {
    const completed = module.topics.filter((_, index) =>
      completedTopics[`${module.id}-${index}`]
    ).length

    return {
      completed,
      total: module.topics.length,
      percentage: Math.round(
        (completed / module.topics.length) * 100
      )
    }
  }

  if (!modules.length) {
    return (
      <div className="learning-page">
        <div className="learning-header">
          <Link to={`/role/${roleId}`} className="learning-back-button">
            ← Back to Role
          </Link>
          <h1>Learning Modules</h1>
          <p>Learning content is not available for this role yet.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="learning-page">

      <div className="learning-header">
        <Link
          to={`/role/${roleId}`}
          className="learning-back-button"
        >
          ← Back to Role
        </Link>

        <span className="learning-label">
          CAREER LEARNING PATH
        </span>

        <h1>{roleName}</h1>

        <p>
          Follow this structured learning path to develop the
          technical skills required for your career.
        </p>
      </div>

      <section className="learning-progress-card">
        <div className="learning-progress-top">
          <div>
            <h2>Your Learning Progress</h2>
            <p>Track your progress as you complete each topic.</p>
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
          <span>{modules.length} learning modules</span>
        </div>

        {progress === 100 && (
          <p className="learning-success">
            Congratulations! You have completed this learning path.
          </p>
        )}
      </section>

      <div className="learning-section-heading">
        <div>
          <h2>Learning Curriculum</h2>
          <p>Explore each module and complete its topics.</p>
        </div>
      </div>

      <div className="learning-modules-list">

        {modules.map((module, index) => {
          const isExpanded = expandedModule === module.id
          const moduleProgress = getModuleProgress(module)

          return (
            <section
              className="learning-module-card"
              key={module.id}
            >

              <button
                type="button"
                className="learning-module-header"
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
                      {moduleProgress.completed}/{moduleProgress.total} topics
                    </span>
                  </div>
                </div>

                <span className="learning-module-toggle">
                  {isExpanded ? '−' : '+'}
                </span>
              </button>

              <div className="learning-module-progress-track">
                <div
                  className="learning-module-progress-fill"
                  style={{
                    width: `${moduleProgress.percentage}%`
                  }}
                />
              </div>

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
                          {isCompleted ? 'Completed ✓' : 'Open Lesson →'}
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
