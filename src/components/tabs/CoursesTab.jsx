import React from 'react';
import { Plus, BookOpen, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

export default function CoursesTab({ courses, users, onRefresh, onOpenModal }) {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await api.deleteCourse(id);
        onRefresh();
      } catch (error) {
        alert('Error deleting course');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Courses</h2>
          <p className="text-gray-600">{courses.length} courses available</p>
        </div>
        <button
          onClick={onOpenModal}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Course
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <button
                onClick={() => handleDelete(course.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.title}</h3>
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{course.description}</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Duration:</span>
                <span className="font-medium">{course.duration} weeks</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Instructor:</span>
                <span className="font-medium">{course.instructorName}</span>
              </div>
            </div>
          </div>
        ))}
        {courses.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            No courses yet. Create your first course!
          </div>
        )}
      </div>
    </div>
  );
}