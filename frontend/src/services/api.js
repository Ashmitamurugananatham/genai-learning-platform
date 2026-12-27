const API_URL = 'http://127.0.0.1:8001';

async function apiRequest(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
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

// Fetch learning modules from PostgreSQL
export async function getLearningModules(careerId) {
  return apiRequest(`/careers/${careerId}/learning-modules`);
}

// Fetch individual lesson content from PostgreSQL
export async function getLessonDetails(careerId, moduleId, topicIndex) {
  return apiRequest(
    `/careers/${careerId}/learning-modules/${moduleId}/lessons/${topicIndex}`
  );
}