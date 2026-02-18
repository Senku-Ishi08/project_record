import React, { useState } from 'react';
import projectService from '../../services/projectService';

const ProjectUpload = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [startDate, setStartDate] = useState('');
  const [targetCompletion, setTargetCompletion] = useState('');
  const [projectStage, setProjectStage] = useState('Ongoing');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validTypes = ['image/png', 'image/jpeg', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      if (!validTypes.includes(selectedFile.type)) {
        setError('Please upload a valid file (PNG, JPEG, PDF, DOCX, XLSX)');
        return;
      }
      
      if (selectedFile.size > maxSize) {
        setError('File size must be less than 10MB');
        return;
      }
      
      setFile(selectedFile);
      setError('');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      const fakeEvent = {
        target: {
          files: [droppedFile]
        }
      };
      handleFileChange(fakeEvent);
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

    if (!startDate || !targetCompletion) {
      setError('Start Date and Target Completion Date are required');
      return;
    }

    // Validate that Target Completion Date is not earlier than Start Date
    const start = new Date(startDate);
    const target = new Date(targetCompletion);
    if (target < start) {
      setError('Target Completion Date cannot be earlier than Start Date');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('budget', budget);
      formData.append('startDate', startDate);
      formData.append('targetCompletion', targetCompletion);
      formData.append('projectStage', projectStage);
      
      if (file) {
        formData.append('file', file);
      }

      const res = await projectService.addProject(formData);
      setSuccess('Project uploaded successfully!');
      
      // Reset form
      setTitle('');
      setDescription('');
      setBudget('');
      setStartDate('');
      setTargetCompletion('');
      setProjectStage('Ongoing');
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please check your blockchain connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Official Admin Portal</h1>
              <p className="text-sm text-gray-500">Authorized personnel only. All actions are logged.</p>
            </div>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Create New Project Record</h2>
            <p className="text-sm text-gray-500">New entries are automatically hashed and added to the blockchain ledger.</p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          {success && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              {success}
            </div>
          )}

          <form onSubmit={handleUpload} className="space-y-6">
            {/* Project Title and Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Title
                </label>
                <input 
                  type="text" 
                  placeholder="e.g., Main St. Drainage" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Allocation (PHP)
                </label>
                <input 
                  type="number" 
                  placeholder="0.00" 
                  value={budget} 
                  onChange={e => setBudget(e.target.value)} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  step="0.01"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea 
                placeholder="Detailed project description..." 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                rows={4}
                required
              />
            </div>

            {/* Start Date and Target Completion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📅 Start Date <span className="text-red-500">*</span>
                </label>
                <input 
                  type="date" 
                  value={startDate} 
                  onChange={e => setStartDate(e.target.value)} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  📅 Target Completion Date <span className="text-red-500">*</span>
                </label>
                <input 
                  type="date" 
                  value={targetCompletion} 
                  onChange={e => setTargetCompletion(e.target.value)} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  required
                />
              </div>
            </div>

            {/* Project Stage */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Stage <span className="text-red-500">*</span>
              </label>
              <select 
                value={projectStage} 
                onChange={e => setProjectStage(e.target.value)} 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                required
              >
                <option value="Ongoing">🔵 Ongoing</option>
                <option value="Completed">🟣 Completed</option>
              </select>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Initial Documents
              </label>
              <div 
                className={`border-2 border-dashed rounded-md p-12 text-center transition-colors ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300 bg-gray-50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input 
                  type="file" 
                  id="file-upload"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label 
                  htmlFor="file-upload" 
                  className="cursor-pointer"
                >
                  {file ? (
                    <div className="text-sm">
                      <svg className="w-8 h-8 text-green-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-gray-700 font-medium">{file.name}</p>
                      <p className="text-gray-500 text-xs mt-1">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setFile(null);
                        }}
                        className="text-blue-600 hover:text-blue-700 text-xs mt-2 underline"
                      >
                        Remove file
                      </button>
                    </div>
                  ) : (
                    <div>
                      <svg className="w-10 h-10 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="text-gray-600 text-sm mb-1">
                        Drag and drop files here, or click to upload
                      </p>
                      <p className="text-gray-400 text-xs">
                        PDF, DOCX, XLSX up to 10MB
                      </p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <button 
                type="button"
                onClick={() => {
                  setTitle('');
                  setDescription('');
                  setBudget('');
                  setStartDate('');
                  setTargetCompletion('');
                  setFile(null);
                  setError('');
                  setSuccess('');
                }}
                className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={loading}
                className="px-6 py-2 text-sm font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                {loading ? 'Creating Record...' : 'Create & Hash Record'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProjectUpload;