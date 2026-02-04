// Resident homepage - Barangay Bolasi Transparency Portal
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Sample project data - replace with actual API call
  const projects = [
    {
      id: 1,
      status: 'Ongoing',
      statusColor: 'blue',
      title: 'Rehabilitation of Barangay Bolasi Covered Court',
      description: 'Structural repairs, repainting, and installation of new basketball rings and LED lighting for the community center.',
      budget: '₱ 1,500,000.00',
      location: 'Purok 5, Bolasi',
      startDate: 'Started Oct 2023'
    },
    {
      id: 2,
      status: 'Verified',
      statusColor: 'purple',
      title: 'Installation of Solar Street Lights',
      description: 'Installation of 50 units of solar-powered street lights to improve visibility and safety at night.',
      budget: '₱ 850,000.00',
      location: 'Purok 1 & 3',
      completedDate: 'Completed Aug 2023'
    },
    {
      id: 3,
      status: 'Completed',
      statusColor: 'green',
      title: 'Drainage System Improvement',
      description: 'Construction of new drainage canals to prevent flooding during heavy rains along the main barangay roads.',
      budget: '₱ 2,200,000.00',
      location: 'Main Road, Bolasi',
      scheduledDate: 'Scheduled Jan 2024'
    },
    {
      id: 4,
      status: 'Ongoing',
      statusColor: 'blue',
      title: 'Barangay Health Center Renovation',
      description: 'Upgrading of medical equipment and renovation of the waiting area for better patient service.',
      budget: '₱ 400,000.00',
      location: 'Barangay Compound',
      startDate: 'Started Nov 2023'
    },
    {
      id: 5,
      status: 'Completed',
      statusColor: 'green',
      title: 'Educational Assistance Program 2023',
      description: 'Financial assistance distribution to 350 deserving students of Barangay Bolasi.',
      budget: '₱ 360,000.00',
      location: 'Barangay Hall',
      completedDate: 'Distributed Sep 2023'
    },
    {
      id: 6,
      status: 'Verified',
      statusColor: 'purple',
      title: 'Construction of Material Recovery Facility',
      description: 'Facility for proper waste segregation and recycling management in compliance with environmental laws.',
      budget: '₱ 750,000.00',
      location: 'Purok 6',
      scheduledDate: 'Scheduled Mar 2024'
    },
    {
      id: 7,
      status: 'Planned',
      statusColor: 'yellow',
      title: 'Water System Upgrade',
      description: 'Replacement of old water pipes and installation of new water meters for better water distribution.',
      budget: '₱ 1,200,000.00',
      location: 'All Puroks',
      scheduledDate: 'Scheduled Jun 2024'
    }
  ];

  const stats = [
    { label: 'Total Projects', value: '6' },
    { label: 'Ongoing', value: '2' },
    { label: 'Completed', value: '2' },
    { label: 'Planned', value: '2' }
  ];

  const getStatusBadgeClass = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-700 border-blue-200',
      purple: 'bg-purple-100 text-purple-700 border-purple-200',
      green: 'bg-green-100 text-green-700 border-green-200',
      yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200'
    };
    return colors[color] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navigation */}
  

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Transparent Governance for Bolasi
          </h1>
          <p className="text-lg md:text-xl mb-8 text-blue-100">
            Access, verify, and track all barangay projects securely. Powered by blockchain<br />
            technology for immutable public records.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-2 flex gap-2">
              <input
                type="text"
                placeholder="Search projects by name, location, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 text-gray-900 focus:outline-none bg-transparent"
              />
              <button className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition whitespace-nowrap">
                Search Records
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100">
              <div className="text-3xl font-bold text-blue-700 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">All Projects</h2>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filter by Type
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
              Sort by Budget
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition">
              <div className="p-6">
                {/* Status Badge */}
                <div className="mb-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadgeClass(project.statusColor)}`}>
                    <span className="w-2 h-2 rounded-full bg-current mr-2"></span>
                    {project.status}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Project Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">{project.budget}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{project.startDate || project.completedDate || project.scheduledDate}</span>
                  </div>
                </div>

                {/* View Details Button */}
                <Link 
                  to={`/projects/${project.id}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  View Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-xl font-bold">Barangay Bolasi</span>
              </div>
              <p className="text-gray-400 text-sm">
                Promoting transparency, accountability, and public trust through secure, blockchain-verified project records.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/dashboard" className="hover:text-white">Public Dashboard</Link></li>
                <li><Link to="/projects" className="hover:text-white">Project Map</Link></li>
                <li><Link to="/transparency" className="hover:text-white">Transparency Board</Link></li>
                <li><Link to="/login" className="hover:text-white">Official Login</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Barangay Hall, Bolasi</li>
                <li>Pangasinan, Philippines</li>
                <li>contact@barangaybolasi.gov.ph</li>
                <li>(075) 123-4567</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Barangay Bolasi. All rights reserved. Built with blockchain technology for transparency.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;