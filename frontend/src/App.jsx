import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Python from './pages/Python'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <nav>
                <h2>GenAI Learning Hub</h2>
                <div>
                  <a href="#home">Home</a>
                  <a href="#technologies">Technologies</a>
                  <a href="#roadmaps">Roadmaps</a>
                  <a href="#interviews">Interview Prep</a>
                </div>
              </nav>

              <section id="home" className="hero">
                <h1>Learn AI. Build Skills. Prepare for the Future.</h1>
                <p>
                  Explore Artificial Intelligence, Generative AI,
                  tools, technologies and practical learning roadmaps.
                </p>
                <a href="#technologies" className="explore-btn">
                  Explore Technologies
                </a>
              </section>

              <section id="technologies" className="section">
                <h2>Explore AI Technologies</h2>

                <div className="cards">
                  <div className="card">
                    <h3>
                      <Link to="/python">Python</Link>
                    </h3>
                    <p>Learn programming for AI and backend development.</p>
                  </div>

                  <div className="card">
                    <h3>Machine Learning</h3>
                    <p>Understand how machines learn from data.</p>
                  </div>

                  <div className="card">
                    <h3>Large Language Models</h3>
                    <p>Explore LLMs and how they generate human-like text.</p>
                  </div>

                  <div className="card">
                    <h3>Prompt Engineering</h3>
                    <p>Learn how to communicate effectively with AI models.</p>
                  </div>

                  <div className="card">
                    <h3>RAG</h3>
                    <p>Build AI applications using external knowledge sources.</p>
                  </div>

                  <div className="card">
                    <h3>Agentic AI</h3>
                    <p>Understand AI agents and autonomous workflows.</p>
                  </div>
                </div>
              </section>

              <section id="roadmaps" className="section">
                <h2>Learning Roadmaps</h2>
                <p>Follow structured learning paths to develop your AI skills.</p>
              </section>

              <section id="interviews" className="section">
                <h2>Interview Preparation</h2>
                <p>Practise important technical concepts and interview questions.</p>
              </section>

              <footer>
                <p>GenAI Learning Hub | Learn. Build. Grow.</p>
              </footer>
            </div>
          }
        />

        <Route path="/python" element={<Python />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

