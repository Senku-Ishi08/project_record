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

  if (!project) return <p className="p-6">Loading...</p>;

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
