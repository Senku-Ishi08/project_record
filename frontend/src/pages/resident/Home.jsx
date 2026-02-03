// Resident homepage
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-900">Welcome to Barangay Bolasi Projects</h1>
        <p className="text-lg text-gray-700 mb-6">View all community projects and their AI-generated risk indicators for transparency and accountability.</p>
        <Link to="/projects" className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold">View All Projects</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <h3 className="text-xl font-bold text-green-700 mb-2">✓ Green</h3>
          <p className="text-gray-600">Budget usage on track</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
          <h3 className="text-xl font-bold text-yellow-700 mb-2">⚠ Yellow</h3>
          <p className="text-gray-600">Potential risk detected</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
          <h3 className="text-xl font-bold text-red-700 mb-2">✕ Red</h3>
          <p className="text-gray-600">High risk or anomaly</p>
        </div>
      </div>
    </div>
  </div>
);

export default Home;
