import React from 'react';
import { Users, BookOpen, Award } from 'lucide-react';

export default function TabNavigation({ activeTab, setActiveTab }) {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-6">
      <div className="flex gap-2 bg-white p-2 rounded-lg shadow-sm">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${
            activeTab === 'users'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Users className="w-5 h-5" />
          Users
        </button>
        <button
          onClick={() => setActiveTab('courses')}
          className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${
            activeTab === 'courses'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          Courses
        </button>
        <button
          onClick={() => setActiveTab('enrollments')}
          className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${
            activeTab === 'enrollments'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Award className="w-5 h-5" />
          Enrollments
        </button>
      </div>
    </div>
  );
}