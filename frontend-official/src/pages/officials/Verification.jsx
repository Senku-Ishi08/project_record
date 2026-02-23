// Blockchain verification
import React, { useState } from 'react';

const Verification = () => {
  const [index, setIndex] = useState('');
  const [project, setProject] = useState(null);

  const handleVerify = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/projects/verify/${index}`);
      if (!response.ok) throw new Error('Failed to fetch project');
      const data = await response.json();
      setProject(data);
    } catch (err) {
      alert('Error fetching project from blockchain');
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Blockchain Verification</h2>
      <input type="number" placeholder="Project index" value={index} onChange={e => setIndex(e.target.value)} className="w-full p-2 border rounded mb-2"/>
      <button onClick={handleVerify} className="bg-blue-600 text-white px-4 py-2 rounded w-full mb-4">Verify</button>

      {project && (
        <div className="border p-4 rounded">
          <p>ID: {project.id}</p>
          <p>Hash: {project.hash}</p>
          <p>Status: {project.status}</p>
          <p>Timestamp: {new Date(project.timestamp * 1000).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default Verification;
