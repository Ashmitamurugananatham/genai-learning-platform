import { Link } from 'react-router-dom'
function Python() {
  return (
    <div>
        <Link to="/">← Back to Home</Link>
      <h1>Python Programming</h1>

      <p>
        Learn Python from fundamentals to advanced concepts
        and understand how it is used in Artificial Intelligence.
      </p>

      <h2>What is Python?</h2>
      <p>
        Python is a high-level, interpreted programming language
        known for its simple syntax and readability.
      </p>

      <h2>Why is Python used in AI?</h2>
      <ul>
        <li>Easy to learn and understand</li>
        <li>Supports Machine Learning</li>
        <li>Supports Generative AI development</li>
        <li>Provides powerful libraries and frameworks</li>
      </ul>
    </div>
  )
}

export default Python