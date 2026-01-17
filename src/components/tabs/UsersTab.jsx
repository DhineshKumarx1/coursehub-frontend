import React from 'react';
import { Plus, Users, GraduationCap, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

export default function UsersTab({ users, onRefresh, onOpenModal }) {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.deleteUser(id);
        onRefresh();
      } catch (error) {
        alert('Error deleting user');
      }
    }
  };

  const students = users.filter(u => u.role === 'STUDENT');
  const instructors = users.filter(u => u.role === 'INSTRUCTOR');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Users</h2>
          <p className="text-gray-600">{students.length} Students, {instructors.length} Instructors</p>
        </div>
        <button
          onClick={onOpenModal}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add User
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Students */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Students
          </h3>
          <div className="space-y-3">
            {students.map(user => (
              <div key={user.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {students.length === 0 && (
              <p className="text-gray-500 text-center py-4">No students yet</p>
            )}
          </div>
        </div>

        {/* Instructors */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            Instructors
          </h3>
          <div className="space-y-3">
            {instructors.map(user => (
              <div key={user.id} className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {instructors.length === 0 && (
              <p className="text-gray-500 text-center py-4">No instructors yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}