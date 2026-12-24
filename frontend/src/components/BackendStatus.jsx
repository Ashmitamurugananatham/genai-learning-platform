import { useEffect, useState } from 'react'
import { checkBackend } from '../services/api'

function BackendStatus() {
  const [status, setStatus] = useState('Checking backend...')

  useEffect(() => {
    checkBackend()
      .then(data => setStatus(data.status))
      .catch(() => setStatus('Backend connection failed'))
  }, [])

  return (
    <div>
      <h3>Backend Connection</h3>
      <p>{status}</p>
    </div>
  )
}

export default BackendStatus