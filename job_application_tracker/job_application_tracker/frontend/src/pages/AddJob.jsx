import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import JobForm from '../components/JobForm';
import { addJob } from '../services/api';
import { CheckCircle, AlertCircle } from 'lucide-react';

const AddJob = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleAddSubmit = async (formData) => {
    try {
      setIsLoading(true);
      setError(null);
      await addJob(formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/applications');
      }, 1500);
    } catch (err) { console.error(err);
      setError('Failed to add job application. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Add New Application</h1>
        <p className="text-gray-500 mt-1">Track a new job opportunity</p>
      </div>

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center text-green-700 animate-fade-in">
          <CheckCircle className="w-5 h-5 mr-3" />
          Successfully added job application! Redirecting...
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center text-red-700">
          <AlertCircle className="w-5 h-5 mr-3" />
          {error}
        </div>
      )}

      <JobForm onSubmit={handleAddSubmit} isLoading={isLoading} buttonText="Add Application" />
    </div>
  );
};

export default AddJob;
