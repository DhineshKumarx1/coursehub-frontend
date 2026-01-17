import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import TabNavigation from './components/layout/TabNavigation';
import UsersTab from './components/tabs/UsersTab';
import CoursesTab from './components/tabs/CoursesTab';
import EnrollmentsTab from './components/tabs/EnrollmentsTab.jsx';
import UserModal from './components/modals/UserModal';
import CourseModal from './components/modals/CourseModal';
import EnrollmentModal from './components/modals/EnrollmentModal';
import { api } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);

  useEffect(() => {
    loadUsers();
    loadCourses();
    loadEnrollments();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const loadCourses = async () => {
    try {
      const data = await api.getCourses();
      setCourses(data);
    } catch (error) {
      console.error('Error loading courses:', error);
    }
  };

  const loadEnrollments = async () => {
    try {
      const data = await api.getEnrollments();
      setEnrollments(data);
    } catch (error) {
      console.error('Error loading enrollments:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'users' && (
          <UsersTab 
            users={users} 
            onRefresh={loadUsers}
            onOpenModal={() => setShowUserModal(true)}
          />
        )}
        {activeTab === 'courses' && (
          <CoursesTab 
            courses={courses} 
            users={users}
            onRefresh={loadCourses}
            onOpenModal={() => setShowCourseModal(true)}
          />
        )}
        {activeTab === 'enrollments' && (
          <EnrollmentsTab 
            enrollments={enrollments}
            users={users}
            courses={courses}
            onRefresh={loadEnrollments}
            onOpenModal={() => setShowEnrollModal(true)}
          />
        )}
      </main>

      {showUserModal && (
        <UserModal 
          onClose={() => setShowUserModal(false)}
          onSuccess={() => {
            loadUsers();
            setShowUserModal(false);
          }}
        />
      )}
      {showCourseModal && (
        <CourseModal 
          users={users}
          onClose={() => setShowCourseModal(false)}
          onSuccess={() => {
            loadCourses();
            setShowCourseModal(false);
          }}
        />
      )}
      {showEnrollModal && (
        <EnrollmentModal 
          users={users}
          courses={courses}
          onClose={() => setShowEnrollModal(false)}
          onSuccess={() => {
            loadEnrollments();
            setShowEnrollModal(false);
          }}
        />
      )}
    </div>
  );
}