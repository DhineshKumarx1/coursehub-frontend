const API_BASE_URL = 'http://localhost:8080/api';

export const api = {
  // Users
  getUsers: () => fetch(`${API_BASE_URL}/users`).then(r => r.json()),
  createUser: (data) => fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  deleteUser: (id) => fetch(`${API_BASE_URL}/users/${id}`, { method: 'DELETE' }),
  
  // Courses
  getCourses: () => fetch(`${API_BASE_URL}/courses`).then(r => r.json()),
  createCourse: (data) => fetch(`${API_BASE_URL}/courses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  deleteCourse: (id) => fetch(`${API_BASE_URL}/courses/${id}`, { method: 'DELETE' }),
  
  // Enrollments
  getEnrollments: () => fetch(`${API_BASE_URL}/enrollments`).then(r => r.json()),
  getEnrollmentsByStudent: (studentId) => 
    fetch(`${API_BASE_URL}/enrollments/student/${studentId}`).then(r => r.json()),
  createEnrollment: (data) => fetch(`${API_BASE_URL}/enrollments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  updateEnrollmentStatus: (id, status) => 
    fetch(`${API_BASE_URL}/enrollments/${id}/status?status=${status}`, {
      method: 'PATCH'
    }).then(r => r.json()),
  deleteEnrollment: (id) => fetch(`${API_BASE_URL}/enrollments/${id}`, { method: 'DELETE' })
};