// Resident project list
import React, { useEffect, useState } from 'react';
import projectService from '../../services/projectService';
import { Link } from 'react-router-dom';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await projectService.getProjects();
      setProjects(res.data);
    };
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-blue-900">All Projects</h2>
        {projects.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">No projects available yet.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {projects.map(p => (
              <li key={p._id} className="bg-white border-l-4 border-blue-500 p-6 rounded-lg shadow hover:shadow-lg transition flex justify-between items-center">
                <Link to={`/projects/${p._id}`} className="font-semibold text-blue-600 hover:text-blue-800 text-lg">{p.title}</Link>
                <span className={`font-bold px-4 py-2 rounded-full text-sm ${p.status === 'Green' ? 'bg-green-100 text-green-700' : p.status === 'Yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                  {p.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ProjectList;
