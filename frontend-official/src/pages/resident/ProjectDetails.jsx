// Resident project details
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import projectService from '../../services/projectService';

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      const res = await projectService.getProjectById(id);
      setProject(res.data);
    };
    fetchProject();
  }, [id]);

  // Format date helper function
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  // Calculate days remaining
  const calculateDaysRemaining = (targetDate) => {
    if (!targetDate) return null;
    const today = new Date();
    const target = new Date(targetDate);
    const diff = target - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  if (!project) return <p className="p-6">Loading...</p>;

  const daysRemaining = calculateDaysRemaining(project.targetCompletion);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-4xl font-bold mb-4 text-blue-900">{project.title}</h2>
          <div className="flex items-center gap-4 mb-6">
            <span className={`font-bold px-4 py-2 rounded-full text-sm ${project.status === 'Green' ? 'bg-green-100 text-green-700' : project.status === 'Yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
              Status: {project.status}
            </span>
            <span className="text-lg font-semibold text-blue-700">Budget: ₱{project.budget.toLocaleString()}</span>
          </div>

          {/* Timeline Section */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-6 border-l-4 border-blue-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">📅 Project Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="bg-blue-500 text-white rounded-full p-3 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Start Date</p>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(project.startDate)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-green-500 text-white rounded-full p-3 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Target Completion</p>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(project.targetCompletion)}</p>
                  {daysRemaining !== null && (
                    <p className={`text-sm mt-1 font-medium ${daysRemaining > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {daysRemaining > 0 ? `${daysRemaining} days remaining` : `${Math.abs(daysRemaining)} days overdue`}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-6 border-l-4 border-blue-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{project.description}</p>
          </div>
          {project.documentUrl && (
            <a href={project.documentUrl} target="_blank" rel="noreferrer" className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold">
              📄 View Document
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
