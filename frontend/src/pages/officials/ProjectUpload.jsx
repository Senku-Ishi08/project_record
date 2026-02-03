// Upload new project with file support
import React, { useState } from 'react';
import projectService from '../../services/projectService';

const ProjectUpload = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [documentUrl, setDocumentUrl] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validTypes = ['image/png', 'image/jpeg', 'application/pdf'];
      if (!validTypes.includes(selectedFile.type)) {
        setError('Please upload a PNG, JPG, or PDF file');
        return;
      }
      setFile(selectedFile);
      setError('');
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!title || !description || !budget) {
      setError('Title, description, and budget are required');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('budget', budget);
      formData.append('documentUrl', documentUrl);
      if (file) {
        formData.append('file', file);
      }

      const res = await projectService.addProject(formData);
      setSuccess('Project uploaded successfully!');
      // Reset form
      setTitle('');
      setDescription('');
      setBudget('');
      setDocumentUrl('');
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please check your blockchain connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-4xl font-bold mb-2 text-blue-900">Upload Project</h2>
          <p className="text-gray-600 mb-6">Upload a project with AI analysis and blockchain verification</p>
          
          {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6">{error}</div>}
          {success && <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded mb-6">{success}</div>}
          
          <form onSubmit={handleUpload} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Project Title *</label>
              <input 
                type="text" 
                placeholder="e.g., Road Rehabilitation Project" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
              <textarea 
                placeholder="Describe the project details and objectives" 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Budget (PHP) *</label>
              <input 
                type="number" 
                placeholder="Budget amount in Philippine Pesos" 
                value={budget} 
                onChange={e => setBudget(e.target.value)} 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Document (Image or PDF)</label>
              <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-500 transition">
                <input 
                  type="file" 
                  accept="image/png,image/jpeg,application/pdf"
                  onChange={handleFileChange}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-2">Supported: PNG, JPG, PDF (Max 5MB)</p>
                {file && <p className="text-sm text-green-600 mt-2 font-semibold">✓ {file.name}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Document URL (Alternative to file upload)</label>
              <input 
                type="url" 
                placeholder="https://example.com/document.pdf" 
                value={documentUrl} 
                onChange={e => setDocumentUrl(e.target.value)} 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white p-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
            >
              {loading ? '⏳ Uploading & Analyzing...' : '🚀 Upload Project'}
            </button>
          </form>

          <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <h3 className="font-bold text-blue-900 mb-3">Processing Steps:</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> AI analysis for budget risk assessment</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Blockchain verification and recording</li>
              <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Automatic status classification (Green/Yellow/Red)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectUpload;
