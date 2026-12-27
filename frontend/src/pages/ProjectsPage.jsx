import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./ProjectsPage.css";

const API_URL = "http://127.0.0.1:8000";

function CodeBlock({ code }) {
  if (!code) return null;

  return (
    <pre className="project-code">
      <code>{code}</code>
    </pre>
  );
}

function ProjectsPage() {
  const { projectId } = useParams();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH PROJECTS FROM FASTAPI / POSTGRESQL

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/projects`);

        if (!response.ok) {
          throw new Error("Unable to fetch projects.");
        }

        const data = await response.json();

        setProjects(data);
      } catch (err) {
        console.error("Projects API Error:", err);
        setError(
          "Unable to load projects. Please check whether the backend server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // LOADING STATE

  if (loading) {
    return (
      <div className="projects-container">
        <h2>Loading projects...</h2>
      </div>
    );
  }

  // ERROR STATE

  if (error) {
    return (
      <div className="projects-container">
        <h2>Something went wrong</h2>
        <p>{error}</p>

        <Link to="/projects" className="project-button">
          Try Again
        </Link>
      </div>
    );
  }

  // PROJECT DETAILS PAGE

  if (projectId) {
    const project = projects.find(
      (item) => item.id === projectId
    );

    if (!project) {
      return (
        <div className="projects-container">
          <h2>Project not found</h2>

          <Link to="/projects" className="project-back">
            ← Back to Projects
          </Link>
        </div>
      );
    }

    return (
      <div className="projects-container">

        <Link to="/projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-detail">

          <h1>{project.title}</h1>

          <p className="project-role">
            {project.role}
          </p>

          <p>{project.description}</p>

          <div className="project-meta">
            <strong>Duration:</strong> {project.duration}
          </div>

          {/* 1. PROJECT OVERVIEW */}

          <section className="tutorial-section">
            <h2>1. Project Overview</h2>
            <p>{project.overview}</p>
          </section>

          {/* 2. PROJECT OBJECTIVE */}

          <section className="tutorial-section">
            <h2>2. Project Objective</h2>
            <p>{project.objective}</p>
          </section>

          {/* 3. LEARNING OBJECTIVES */}

          <section className="tutorial-section">
            <h2>3. Learning Objectives</h2>

            <ul>
              {project.learningObjectives?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 4. TECHNOLOGIES */}

          <section className="tutorial-section">
            <h2>4. Technologies Required</h2>

            <div className="technology-list">
              {project.technologies?.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </section>

          {/* 5. PREREQUISITES */}

          <section className="tutorial-section">
            <h2>5. Prerequisites</h2>

            <ul>
              {project.requirements?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 6. FOLDER STRUCTURE */}

          <section className="tutorial-section">
            <h2>6. Project Folder Structure</h2>

            <CodeBlock code={project.folderStructure} />
          </section>

          {/* 7. ENVIRONMENT SETUP */}

          <section className="tutorial-section">
            <h2>7. Environment Setup</h2>

            {project.setup?.map((step, index) => (
              <div className="tutorial-step" key={index}>
                <h3>{step.title}</h3>

                <p>{step.explanation}</p>

                {step.command && (
                  <CodeBlock code={step.command} />
                )}
              </div>
            ))}
          </section>

          {/* 8. IMPLEMENTATION */}

          <section className="tutorial-section">
            <h2>8. Step-by-Step Implementation</h2>

            {project.implementation?.map((step, index) => (
              <div className="tutorial-step" key={index}>
                <h3>{step.title}</h3>

                <p>{step.explanation}</p>

                {step.code && (
                  <CodeBlock code={step.code} />
                )}

                {step.command && (
                  <CodeBlock code={step.command} />
                )}
              </div>
            ))}
          </section>

          {/* 9. COMPLETE CODE */}

          <section className="tutorial-section">
            <h2>9. Complete Code / Integration Notes</h2>

            <p>
              Follow the implementation steps in order.
              Where complete code is provided, use it as
              the consolidated version of the project.
            </p>

            <CodeBlock code={project.completeCode} />
          </section>

          {/* 10. EXPECTED OUTPUT */}

          <section className="tutorial-section">
            <h2>10. Expected Output</h2>

            <p>{project.expectedOutput}</p>
          </section>

          {/* 11. TESTING */}

          <section className="tutorial-section">
            <h2>11. Testing</h2>

            {project.testing?.map((test, index) => (
              <div className="test-card" key={index}>
                <h3>Test Case {index + 1}</h3>

                <p>
                  <strong>Input:</strong> {test.input}
                </p>

                <p>
                  <strong>Expected Result:</strong>{" "}
                  {test.expected}
                </p>
              </div>
            ))}
          </section>

          {/* 12. TROUBLESHOOTING */}

          <section className="tutorial-section">
            <h2>12. Common Errors and Troubleshooting</h2>

            {project.troubleshooting?.map((item, index) => (
              <div className="test-card" key={index}>
                <h3>{item.problem}</h3>

                <p>{item.solution}</p>
              </div>
            ))}
          </section>

          {/* 13. ENHANCEMENTS */}

          <section className="tutorial-section">
            <h2>13. Further Improvements</h2>

            <ul>
              {project.enhancements?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 14. INTERVIEW QUESTIONS */}

          <section className="tutorial-section">
            <h2>14. Interview Questions and Answers</h2>

            {project.interviewQuestions?.map((item, index) => (
              <div className="test-card" key={index}>
                <h3>
                  Q{index + 1}. {item.question}
                </h3>

                <p>{item.answer}</p>
              </div>
            ))}
          </section>

          {/* 15. FINAL OUTCOME */}

          <section className="tutorial-section project-outcome">
            <h2>15. Final Project Outcome</h2>

            <p>{project.outcome}</p>
          </section>

          <Link to="/projects" className="project-button">
            ← Back to All Projects
          </Link>

        </div>
      </div>
    );
  }

  // PROJECT LISTING PAGE

  return (
    <div className="projects-container">

      <header className="projects-header">

        <Link to="/" className="project-back">
          ← Home
        </Link>

        <span className="eyebrow">
          LEARN BY BUILDING
        </span>

        <h1>Explore Mini Projects</h1>

        <p>
          Build practical applications, improve your technical
          knowledge and gain hands-on experience through
          beginner-friendly projects.
        </p>

      </header>

      {/* ALL PROJECT CARDS */}

      <div className="projects-grid">

        {projects.map((project) => (

          <div className="project-card" key={project.id}>

            <h2>{project.title}</h2>

            <p className="project-role">
              {project.role}
            </p>

            <p>{project.description}</p>

            <div className="project-duration">
              Duration: {project.duration}
            </div>

            <Link
              to={`/projects/${project.id}`}
              className="project-button"
            >
              Start Learning →
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ProjectsPage;