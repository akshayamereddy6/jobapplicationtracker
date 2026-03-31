import React, { useState, useEffect } from 'react';
import JobTable from '../components/JobTable';
import { getJobs, deleteJob } from '../services/api';
import { AlertCircle, CheckCircle } from 'lucide-react';

const ViewApplications = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setIsLoading(true);
      const data = await getJobs();
      setJobs(data);
    } catch (err) { console.error(err);
      setError('Failed to fetch job applications.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      setSuccessMsg('Job application deleted successfully.');
      fetchJobs();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) { console.error(err);
      setError('Failed to delete job application.');
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">All Applications</h1>
        <p className="text-gray-500 mt-1">Manage all your applied jobs</p>
      </div>

      {successMsg && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center text-green-700 animate-fade-in transition-all">
          <CheckCircle className="w-5 h-5 mr-3" />
          {successMsg}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center text-red-700">
          <AlertCircle className="w-5 h-5 mr-3" />
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center my-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <JobTable jobs={jobs} onDelete={handleDelete} isDashboard={false} />
      )}
    </div>
  );
};

export default ViewApplications;
