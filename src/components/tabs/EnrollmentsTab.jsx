import React from 'react';
import { UserPlus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

export default function EnrollmentsTab({ enrollments, users, courses, onRefresh, onOpenModal }) {
  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.updateEnrollmentStatus(id, newStatus);
      onRefresh();
    } catch (error) {
      alert('Error updating enrollment status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this enrollment?')) {
      try {
        await api.deleteEnrollment(id);
        onRefresh();
      } catch (error) {
        alert('Error deleting enrollment');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Enrollments</h2>
          <p className="text-gray-600">{enrollments.length} active enrollments</p>
        </div>
        <button
          onClick={onOpenModal}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <UserPlus className="w-5 h-5" />
          Enroll Student
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Enrolled</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {enrollments.map(enrollment => (
              <tr key={enrollment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">{enrollment.studentName}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-gray-900">{enrollment.courseTitle}</p>
                </td>
                <td className="px-6 py-4">
                  <select
                    value={enrollment.courseStatus}
                    onChange={(e) => handleStatusChange(enrollment.id, e.target.value)}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      enrollment.courseStatus === 'COMPLETED'
                        ? 'bg-green-100 text-green-800'
                        : enrollment.courseStatus === 'IN_PROGRESS'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="DROPPED">Dropped</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(enrollment.enrolledAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleDelete(enrollment.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {enrollments.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No enrollments yet. Enroll your first student!
          </div>
        )}
      </div>
    </div>
  );
}