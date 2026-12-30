const API_URL = 'http://127.0.0.1:8000';

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || `API Error: ${response.status}`);
  }

  return data;
}

// Check backend connection
export async function checkBackend() {
  return apiRequest('/health');
}

// Fetch all career roles
export async function getCareers() {
  return apiRequest('/careers');
}

// Fetch complete details of an individual career
export async function getCareerDetails(careerId) {
  return apiRequest(`/careers/${careerId}/details`);
}

// Fetch learning modules
export async function getLearningModules(careerId) {
  return apiRequest(`/careers/${careerId}/learning-modules`);
}

// Fetch individual lesson content
export async function getLessonDetails(careerId, moduleId, topicIndex) {
  return apiRequest(
    `/careers/${careerId}/learning-modules/${moduleId}/lessons/${topicIndex}`
  );
}

// AI Tutor
export async function askAITutor(data) {
  return apiRequest('/ai/tutor', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// AI Quiz Generator
export async function generateAIQuiz(data) {
  return apiRequest('/ai/generate-quiz', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// AI Answer Evaluator
export async function evaluateAIAnswer(data) {
  return apiRequest('/ai/evaluate-answer', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Submit Quiz
export async function submitAIQuiz(data) {
  return apiRequest('/ai/submit-quiz', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Learning Dashboard
export async function getLearningDashboard(userId) {
  return apiRequest(`/ai/learning-dashboard/${userId}`);
}