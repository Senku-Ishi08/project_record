import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import projectService from '../../services/projectService';

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterStage, setFilterStage] = useState('all');
  const [loading, setLoading] = useState(true);

  // Fetch projects from backend/API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await projectService.getProjects();
        setProjects(res.data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Filtered projects based on search and filter
  const filteredProjects = projects.filter(project => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === 'all' || project.status?.toLowerCase() === filterStatus.toLowerCase();
    const matchesStage = 
      filterStage === 'all' || project.projectStage === filterStage;
    return matchesSearch && matchesStatus && matchesStage;
  });

  // Format date helper function
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Status badge helper
  const getStatusBadgeClass = (status) => {
    const colors = {
      ongoing: 'bg-blue-100 text-blue-700 border-blue-200',
      completed: 'bg-purple-100 text-purple-700 border-purple-200',
    };
    return colors[status?.toLowerCase()] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  // Stats dynamic
  const stats = [
    { label: 'Total Projects', value: projects.length },
    { label: 'Ongoing', value: projects.filter(p => p.projectStage === 'Ongoing').length },
    { label: 'Completed', value: projects.filter(p => p.projectStage === 'Completed').length },
  ];

  if (loading) {
    return <div className="text-center mt-16 text-lg font-medium">Loading projects...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Transparent Governance for Bolasi
          </h1>
          <p className="text-lg md:text-xl mb-8 text-blue-100">
            Access, verify, and track all barangay projects securely.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-2 flex gap-2">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 text-gray-900 focus:outline-none bg-transparent"
              />
              <button className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition whitespace-nowrap">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="flex flex-wrap justify-center gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100 w-64">
              <div className="text-3xl font-bold text-blue-700 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 flex-wrap">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Risk Status</label>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="low risk">Low risk</option>
              <option value="suspicious / might be fraud">Suspicious / Might be Fraud</option>
              <option value="high risk / likely fraud">High risk / Likely Fraud</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project Stage</label>
            <select 
              value={filterStage} 
              onChange={(e) => setFilterStage(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Stages</option>
              <option value="Ongoing">🔵 Ongoing</option>
              <option value="Completed">🟣 Completed</option>
            </select>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <p className="text-gray-500 text-lg">No projects found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div key={project._id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition">
                <div className="p-6">
                  {/* Status and Stage Badges */}
                  <div className="mb-4 flex gap-2 flex-wrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadgeClass(project.status)}`}>
                      {project.status}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${project.projectStage === 'Ongoing' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-purple-100 text-purple-700 border-purple-200'}`}>
                      {project.projectStage === 'Ongoing' ? '🔵' : '🟣'} {project.projectStage}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.description}</p>

                  <div className="space-y-2 mb-4 text-sm text-gray-700">
                    <div>Budget: ₱{project.budget?.toLocaleString() || 0}</div>
                    <div className="flex items-center gap-2">
                      <span>📅 Start: {formatDate(project.startDate)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>📅 Target: {formatDate(project.targetCompletion)}</span>
                    </div>
                  </div>

                  <Link 
                    to={`/projects/${project._id}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
