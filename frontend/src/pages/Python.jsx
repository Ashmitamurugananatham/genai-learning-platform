
import { Link } from 'react-router-dom'

function Python() {
  return (
    <div className="python-page">
      <Link to="/" className="back-link">
        ← Back 
      </Link>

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

      <h2>Python Learning Roadmap</h2>

      <h3>1. Beginner Level</h3>
      <ul>
        <li>Introduction to Python</li>
        <li>Variables and Data Types</li>
        <li>Operators</li>
        <li>Conditional Statements</li>
        <li>Loops</li>
        <li>Functions</li>
      </ul>
      <h3>2. Intermediate Level</h3>
<ul>
  <li>Lists, Tuples and Sets</li>
  <li>Dictionaries</li>
  <li>String Manipulation</li>
  <li>File Handling</li>
  <li>Exception Handling</li>
  <li>Object-Oriented Programming</li>
  <li>Modules and Packages</li>
  <li>Working with APIs</li>
</ul>

<h3>3. Advanced Level</h3>
<ul>
  <li>Decorators</li>
  <li>Generators and Iterators</li>
  <li>Lambda Functions</li>
  <li>Multithreading and Multiprocessing</li>
  <li>Asynchronous Programming</li>
  <li>Virtual Environments</li>
  <li>Python Libraries for AI</li>
  <li>NumPy and Pandas</li>
</ul>
    </div>
  )
}

export default Python
