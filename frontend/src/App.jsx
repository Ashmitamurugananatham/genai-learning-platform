import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useLocation
} from 'react-router-dom'
import './App.css'
import LearningPage from './pages/LearningPage'
import LessonPage from './pages/LessonPage'
import { useEffect, useState } from 'react'
import { getCareers, getCareerDetails } from './services/api'
import ProjectsPage from './pages/ProjectsPage'

const roles = [
  {
    id: 'genai-engineer',
    title: 'GenAI Engineer',
    icon: '🧠',
    short: 'Build intelligent AI solutions',
    overview:
      'A GenAI Engineer designs and develops applications powered by Generative AI models such as GPT, Claude and Llama. They use RAG systems, prompt engineering and modern AI frameworks to build intelligent solutions.',
    suitable: [
      'Curious about AI and emerging technologies',
      'Good at logical thinking and problem solving',
      'Enjoys coding and solving complex problems',
      'Wants a career in cutting-edge technology',
      'Interested in building real-world AI solutions',
    ],
    responsibilities: [
      'Build and deploy Generative AI applications',
      'Integrate Large Language Models (LLMs)',
      'Develop Retrieval-Augmented Generation systems',
      'Design effective prompts',
      'Evaluate and improve model performance',
    ],
    skills: [
      'Python',
      'Machine Learning',
      'LLM Fundamentals',
      'Prompt Engineering',
      'RAG Pipelines',
      'Vector Databases',
      'LangChain',
      'Agentic AI',
      'API Development',
      'Cloud Deployment',
    ],
    tools: [
      ['Python', 'https://cdn.simpleicons.org/python'],
      ['LangChain', 'https://cdn.simpleicons.org/langchain'],
      ['OpenAI', 'https://cdn.simpleicons.org/openai'],
      ['Hugging Face', 'https://cdn.simpleicons.org/huggingface'],
    ],
    roadmap: [
      'Python Programming',
      'Machine Learning Basics',
      'LLM Fundamentals',
      'Prompt Engineering',
      'RAG and Vector Databases',
      'Build and Deploy Projects',
    ],
    modules: [
      'Role-Based Learning Roadmap',
      'Technical Interview Questions',
      'Coding Assessments',
      'Practical GenAI Projects',
      'Resume Preparation',
      'AI Mock Interviews',
    ],
  },
  {
    id: 'llm-engineer',
    title: 'LLM Engineer',
    icon: '⚙️',
    short: 'Work with large language models',
    overview:
      'An LLM Engineer develops, customizes and optimizes applications powered by Large Language Models. The role involves understanding transformer architectures, fine-tuning models and improving model performance.',
    suitable: [
      'Interested in language models and NLP',
      'Enjoys Python programming',
      'Likes understanding how AI models work',
      'Interested in deep learning',
      'Enjoys experimentation and optimization',
    ],
    responsibilities: [
      'Work with Large Language Models',
      'Understand transformer architectures',
      'Fine-tune pre-trained models',
      'Optimize model inference',
      'Evaluate model performance',
    ],
    skills: [
      'Python',
      'Deep Learning',
      'Neural Networks',
      'Transformer Architecture',
      'Attention Mechanisms',
      'LLM Fine-Tuning',
      'Tokenization',
      'Model Evaluation',
      'Inference Optimization',
    ],
    tools: [
      ['PyTorch', 'https://cdn.simpleicons.org/pytorch'],
      ['Hugging Face', 'https://cdn.simpleicons.org/huggingface'],
      ['TensorFlow', 'https://cdn.simpleicons.org/tensorflow'],
      ['NVIDIA CUDA', 'https://cdn.simpleicons.org/nvidia'],
    ],
    roadmap: [
      'Python and Mathematics',
      'Machine Learning',
      'Deep Learning',
      'Transformer Architecture',
      'LLM Fundamentals',
      'Fine-Tuning Techniques',
      'Model Optimization Projects',
    ],
    modules: [
      'LLM Learning Roadmap',
      'LLM Interview Questions',
      'Python Coding Tests',
      'Fine-Tuning Projects',
      'Resume Preparation',
      'AI Mock Interviews',
    ],
  },
  {
    id: 'ai-agent-developer',
    title: 'AI Agent Developer',
    icon: '🤖',
    short: 'Create autonomous AI agents',
    overview:
      'An AI Agent Developer builds AI systems that can reason, make decisions, use tools and complete multi-step tasks. The role combines LLMs, memory, APIs and agent orchestration frameworks.',
    suitable: [
      'Interested in autonomous AI systems',
      'Enjoys Python and application development',
      'Likes solving multi-step problems',
      'Interested in automation and workflows',
      'Enjoys experimenting with AI tools',
    ],
    responsibilities: [
      'Develop autonomous AI agents',
      'Build multi-step agent workflows',
      'Integrate external tools and APIs',
      'Implement agent memory',
      'Test and evaluate agent behaviour',
    ],
    skills: [
      'Python',
      'LLM Fundamentals',
      'Prompt Engineering',
      'Agentic AI Concepts',
      'Tool Calling',
      'Agent Memory',
      'Multi-Agent Systems',
      'RAG Integration',
      'API Integration',
    ],
    tools: [
      ['LangChain', 'https://cdn.simpleicons.org/langchain'],
      ['OpenAI', 'https://cdn.simpleicons.org/openai'],
      ['Python', 'https://cdn.simpleicons.org/python'],
      ['FastAPI', 'https://cdn.simpleicons.org/fastapi'],
    ],
    roadmap: [
      'Python Programming',
      'LLM Fundamentals',
      'Prompt Engineering',
      'AI Agent Concepts',
      'Tool Calling and Memory',
      'Agentic AI Frameworks',
      'Build Agent Projects',
    ],
    modules: [
      'Agent Development Roadmap',
      'Agentic AI Interview Questions',
      'Python Coding Assessments',
      'AI Agent Projects',
      'Resume Preparation',
      'AI Mock Interviews',
    ],
  },
  {
    id: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    icon: '📊',
    short: 'Turn data into insights',
    overview:
      'A Machine Learning Engineer designs, trains, evaluates and deploys machine learning models. They work with data, algorithms and model evaluation techniques to create systems that learn from patterns.',
    suitable: [
      'Interested in mathematics and statistics',
      'Enjoys working with data',
      'Likes Python programming',
      'Interested in predictive systems',
      'Enjoys experimentation and problem solving',
    ],
    responsibilities: [
      'Prepare and process datasets',
      'Develop machine learning models',
      'Train and evaluate algorithms',
      'Improve model performance',
      'Deploy models into applications',
    ],
    skills: [
      'Python',
      'Statistics and Probability',
      'Linear Algebra',
      'Data Preprocessing',
      'Supervised Learning',
      'Unsupervised Learning',
      'Deep Learning',
      'Feature Engineering',
      'Model Evaluation',
    ],
    tools: [
      ['Python', 'https://cdn.simpleicons.org/python'],
      ['Scikit-learn', 'https://cdn.simpleicons.org/scikitlearn'],
      ['Pandas', 'https://cdn.simpleicons.org/pandas'],
      ['PyTorch', 'https://cdn.simpleicons.org/pytorch'],
    ],
    roadmap: [
      'Python Programming',
      'Mathematics and Statistics',
      'Data Analysis',
      'Machine Learning Algorithms',
      'Feature Engineering',
      'Deep Learning',
      'Build ML Projects',
    ],
    modules: [
      'Machine Learning Roadmap',
      'ML Interview Questions',
      'Python Coding Assessments',
      'Machine Learning Projects',
      'Resume Preparation',
      'AI Mock Interviews',
    ],
  },
  {
    id: 'ai-application-developer',
    title: 'AI Application Developer',
    icon: '💻',
    short: 'Build AI-powered applications',
    overview:
      'An AI Application Developer builds software applications powered by AI models and APIs. The role combines frontend and backend development with AI integration to create useful applications such as chatbots and assistants.',
    suitable: [
      'Interested in software development',
      'Enjoys building websites and applications',
      'Likes working with APIs',
      'Interested in integrating AI into products',
      'Enjoys both frontend and backend coding',
    ],
    responsibilities: [
      'Develop AI-powered applications',
      'Integrate AI models and APIs',
      'Build frontend and backend features',
      'Connect applications to databases',
      'Test and maintain AI applications',
    ],
    skills: [
      'Python',
      'JavaScript',
      'React Fundamentals',
      'Backend Development',
      'REST API Integration',
      'LLM API Integration',
      'Prompt Engineering',
      'Database Management',
      'Application Deployment',
    ],
    tools: [
      ['React', 'https://cdn.simpleicons.org/react'],
      ['Python', 'https://cdn.simpleicons.org/python'],
      ['FastAPI', 'https://cdn.simpleicons.org/fastapi'],
      ['PostgreSQL', 'https://cdn.simpleicons.org/postgresql'],
    ],
    roadmap: [
      'Programming Fundamentals',
      'Python and JavaScript',
      'Frontend Development',
      'Backend Development',
      'API Integration',
      'LLM Integration',
      'Build AI Applications',
    ],
    modules: [
      'Application Development Roadmap',
      'Technical Interview Questions',
      'Coding Assessments',
      'AI Application Projects',
      'Resume Preparation',
      'AI Mock Interviews',
    ],
  },
  {
    id: 'mlops-engineer',
    title: 'MLOps Engineer',
    icon: '☁️',
    short: 'Deploy and scale ML systems',
    overview:
      'An MLOps Engineer focuses on deploying, automating, monitoring and maintaining machine learning systems. The role combines machine learning knowledge with software engineering and infrastructure practices.',
    suitable: [
      'Interested in cloud and infrastructure',
      'Enjoys automation and problem solving',
      'Interested in machine learning systems',
      'Likes working with development tools',
      'Wants to learn deployment and monitoring',
    ],
    responsibilities: [
      'Deploy machine learning models',
      'Build automated ML pipelines',
      'Monitor model performance',
      'Manage model versions',
      'Maintain scalable ML infrastructure',
    ],
    skills: [
      'Python',
      'Machine Learning Basics',
      'Linux Fundamentals',
      'Git and GitHub',
      'Docker',
      'Kubernetes',
      'CI/CD Pipelines',
      'Cloud Computing',
      'Model Monitoring',
    ],
    tools: [
      ['Docker', 'https://cdn.simpleicons.org/docker'],
      ['Kubernetes', 'https://cdn.simpleicons.org/kubernetes'],
      ['MLflow', 'https://cdn.simpleicons.org/mlflow'],
      ['AWS', 'https://cdn.simpleicons.org/amazonaws'],
    ],
    roadmap: [
      'Python Programming',
      'Linux and Git',
      'Machine Learning Basics',
      'Docker Fundamentals',
      'CI/CD Concepts',
      'Cloud Platforms',
      'Build MLOps Projects',
    ],
    modules: [
      'MLOps Learning Roadmap',
      'MLOps Interview Questions',
      'Technical Assessments',
      'Deployment Projects',
      'Resume Preparation',
      'AI Mock Interviews',
    ],
  },
]

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-logo">AI</span>
        <span>GenAI Career Hub</span>
      </Link>

      <div className="nav-links">
       <Link to="/">Home</Link>
       <Link to="/projects">Projects</Link>
       <a href="/#career-paths">Career Paths</a>
       <a href="/#about">About</a>
       <a className="nav-button" href="/#career-paths">Get Started</a>
      </div>
    </nav>
  )
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-glow" />
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <div className="ai-chip">
        <span>AI</span>
        <small>✦ ✦ ✦</small>
      </div>
      <span className="cube cube-one">◆</span>
      <span className="cube cube-two">◆</span>
      <span className="cube cube-three">◆</span>
      <span className="sparkle sparkle-one">✦</span>
      <span className="sparkle sparkle-two">✧</span>
    </div>
  )
}

function Home({ roles: careerRoles, loading, error }) {
  return (
    <div className="home-page">
      <Navbar />

      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">YOUR AI CAREER JOURNEY STARTS HERE</span>
          <h1>
            Build Your Future in
            <span> Artificial Intelligence</span>
          </h1>
          <p>
            Explore AI career paths. Develop industry-relevant
            skills. Prepare for your next opportunity.
          </p>
        </div>
        <HeroArtwork />
      </section>

      <section className="career-section" id="career-paths">
        <div className="section-heading">
          <h2>Explore AI Career Paths</h2>
          <p>Choose your target role and explore a dedicated learning path.</p>
          <span className="heading-line" />
        </div>

        <div className="career-grid">
          {careerRoles.map((role) => (
            <Link
              to={`/role/${role.id}`}
              className="career-card"
              key={role.id}
            >
              <span className="career-icon">{role.icon}</span>
              <h3>{role.title}</h3>
              <p>{role.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="journey-banner" id="about">
        <div className="journey-symbol">✦</div>
        <div>
          <h2>Your journey into AI starts with the right path.</h2>
          <p>
            GenAI Career Hub brings learning roadmaps, technical skills,
            interview preparation and project guidance together.
          </p>
        </div>
        <div className="journey-decoration" aria-hidden="true">
          <span>🎓</span>
          <span>📈</span>
          <span>💻</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <span className="brand-logo">AI</span>
          <strong>GenAI Career Hub</strong>
        </div>
        <span className="footer-tagline">Learn. Build. Grow.</span>
        <span className="copyright">© 2026 GenAI Career Hub</span>
      </footer>
    </div>
  )
}

function DetailList({ items }) {
  return (
    <div className="check-list">
      {items.map((item) => (
        <div className="check-item" key={item}>
          <span className="check-icon">✓</span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  )
}

// Individual Career Details Page
function RolePage({ roles: careerRoles, loading }) {
  const { roleId } = useParams()

  const frontendRole = careerRoles.find(
    (item) => item.id === roleId
  )

  const [careerDetails, setCareerDetails] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState('')

  // Fetch career details from PostgreSQL
  useEffect(() => {
    if (loading || !frontendRole) return

    if (!frontendRole.career_id) {
      setDetailsError('Career ID is missing.')
      return
    }

    let cancelled = false

    setCareerDetails(null)
    setDetailsLoading(true)
    setDetailsError('')

    getCareerDetails(frontendRole.career_id)
      .then((data) => {
        if (cancelled) return

        setCareerDetails({
          overview: data.description,
          suitable: data.suitable || [],
          responsibilities: data.responsibilities || [],
          skills: data.skills || [],
          tools: data.tools || [],
          roadmap: data.roadmap || [],
          modules: data.modules || []
        })
      })
      .catch((error) => {
        if (!cancelled) {
          setDetailsError(error.message)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setDetailsLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [frontendRole?.career_id, loading])

  // Combine existing frontend information with database information
  const role = frontendRole && careerDetails
    ? { ...frontendRole, ...careerDetails }
    : frontendRole

  // Loading careers
  if (loading) {
    return (
      <main className="not-found">
        <h2>Loading careers...</h2>
      </main>
    )
  }

  // Career not found
  if (!role) {
    return (
      <main className="not-found">
        <h2>Career path not found</h2>
        <Link to="/" className="back-button">
          Back to Home
        </Link>
      </main>
    )
  }

  // Loading career details
  if (detailsLoading || !careerDetails && !detailsError) {
    return (
      <main className="not-found">
        <h2>Loading career details...</h2>
      </main>
    )
  }

  // API error
  if (detailsError) {
    return (
      <main className="not-found">
        <h2>Unable to load career details</h2>
        <p>{detailsError}</p>
        <Link to="/" className="back-button">
          Back to Home
        </Link>
      </main>
    )
  }

  return (
    <div className="role-page">
      <Navbar />

      <main className="role-container">

        <div className="role-top">
          <div className="role-intro">
            <span className="eyebrow">YOUR AI CAREER PATH</span>

            <h1>{role.title}</h1>

            <p>
              {role.short}. Explore the skills, tools and learning path
              required to prepare for this career.
            </p>
          </div>

          <div className="role-art" aria-hidden="true">
            <div className="role-art-glow" />
            <div className="role-art-icon">{role.icon}</div>
            <span className="role-art-orbit orbit-one" />
            <span className="role-art-orbit orbit-two" />
            <span className="role-art-spark">✦</span>
          </div>

          <Link to="/" className="back-button">
            <span>←</span> Back
          </Link>
        </div>

        <section className="info-card about-card">
          <h2>
            <span className="section-icon">✧</span>
            About the Role
          </h2>
          <p>{role.overview}</p>
        </section>

        <section className="info-card suitable-card">
          <h2>
            <span className="section-icon">♟</span>
            Who Suits This Role?
          </h2>
          <DetailList items={role.suitable} />
        </section>

        <section className="info-card">
          <h2>
            <span className="section-icon">▣</span>
            Key Responsibilities
          </h2>
          <DetailList items={role.responsibilities} />
        </section>

        <section className="info-card">
          <h2>
            <span className="section-icon">⚙</span>
            Technical Skills Required
          </h2>

          <div className="skill-tags">
            {role.skills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <div className="detail-columns">

          <section className="info-card tools-card">
            <h2>
              <span className="section-icon">🔧</span>
              Tools and Technologies
            </h2>

            <div className="tools-grid">
              {role.tools.map(([name, image]) => (
                <div className="tool-item" key={name}>
                  <div className="tool-logo">
                    <span>{name.slice(0, 2).toUpperCase()}</span>

                    <img
                      src={image}
                      alt={`${name} logo`}
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>

                  <span>{name}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="info-card roadmap-card">
            <h2>
              <span className="section-icon">▤</span>
              Learning Roadmap
            </h2>

            <DetailList items={role.roadmap} />
          </section>

        </div>

        <section className="info-card modules-card">
          <h2>
            <span className="section-icon">🏆</span>
            Career Preparation Modules
          </h2>

          <DetailList items={role.modules} />

          <Link
            to={`/role/${role.id}/learning`}
            className="learning-primary-button"
          >
            Start Learning Modules →
          </Link>
        </section>

        <footer className="detail-footer">
          <span>GenAI Career Hub</span>
          <span>Learn. Build. Grow.</span>
        </footer>

      </main>
    </div>
  )
}


// Scroll to top when navigating between pages
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}


// Main Application
function App() {
  const [careerRoles, setCareerRoles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch careers from PostgreSQL through FastAPI
  useEffect(() => {
    getCareers()
      .then((databaseCareers) => {

        const matchedRoles = roles
          .map((role) => {
            const databaseCareer = databaseCareers.find(
              (career) =>
                career.career_name.trim().toLowerCase() ===
                role.title.trim().toLowerCase()
            )

            return databaseCareer
              ? {
                  ...role,
                  career_id: databaseCareer.career_id
                }
              : null
          })
          .filter(Boolean)

        setCareerRoles(matchedRoles)
      })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              roles={careerRoles}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/role/:roleId"
          element={
            <RolePage
              roles={careerRoles}
              loading={loading}
            />
          }
        />

        <Route
          path="/role/:roleId/learning"
          element={<LearningPage />}
        />

        <Route
          path="/role/:roleId/learning/:moduleId/:topicIndex"
          element={<LessonPage />}
        />
        <Route
          path="/projects"
          element={<ProjectsPage />}
        />

         <Route
          path="/projects/:projectId"
          element={<ProjectsPage />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App