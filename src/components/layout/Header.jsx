import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <GraduationCap className="w-10 h-10 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-900">CourseHub</h1>
        </div>
        <p className="text-gray-600 mt-1">Student Course Enrollment System</p>
      </div>
    </header>
  );
}