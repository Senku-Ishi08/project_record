// Dashboard with project overview
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import projectService from '../../services/projectService';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await projectService.getProjects();
      setProjects(res.data);
    };
    fetchProjects();
  }, []);

  // Format date helper function
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-4xl font-bold text-blue-900">Officials Dashboard</h2>
            <p className="text-gray-600 mt-2">Manage and monitor all projects</p>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={() => navigate('/upload')}
              className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
            >
              ➕ Upload Project
            </button>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
            >
              Logout
            </button>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">No projects uploaded yet. Start by uploading your first project!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map(p => (
              <div key={p._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-semibold text-gray-800 text-lg flex-1 mr-4">{p.title}</h4>
                    <span className={`font-bold px-4 py-2 rounded-full text-sm flex-shrink-0 ${p.status === 'Green' ? 'bg-green-100 text-green-700' : p.status === 'Yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {p.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{p.description || 'No description'}</p>
                </div>
                <div className="px-6 py-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 flex-shrink-0">Budget:</span>
                    <span className="text-lg font-bold text-blue-600">₱{p.budget?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 flex-shrink-0">📅 Start:</span>
                    <span className="text-sm text-gray-700">{formatDate(p.startDate)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 flex-shrink-0">📅 Target:</span>
                    <span className="text-sm text-gray-700">{formatDate(p.targetCompletion)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
