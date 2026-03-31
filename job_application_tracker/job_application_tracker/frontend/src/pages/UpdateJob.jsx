import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import JobForm from '../components/JobForm';
import { getJobById, updateJob } from '../services/api';
import { CheckCircle, AlertCircle } from 'lucide-react';

const UpdateJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      setIsLoading(true);
      const data = await getJobById(id);
      setJob(data);
    } catch (err) { console.error(err);
      setError('Failed to fetch job application details.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateSubmit = async (formData) => {
    try {
      setIsUpdating(true);
      setError(null);
      await updateJob(id, formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/applications');
      }, 1500);
    } catch (err) { console.error(err);
      setError('Failed to update job application. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Update Application</h1>
        <p className="text-gray-500 mt-1">Modify your tracked job application</p>
      </div>

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center text-green-700 animate-fade-in">
          <CheckCircle className="w-5 h-5 mr-3" />
          Successfully updated job application! Redirecting...
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center text-red-700">
          <AlertCircle className="w-5 h-5 mr-3" />
          {error}
        </div>
      )}

      {job && (
        <JobForm
          initialData={job}
          onSubmit={handleUpdateSubmit}
          isLoading={isUpdating}
          buttonText="Update Application"
        />
      )}
    </div>
  );
};

export default UpdateJob;
