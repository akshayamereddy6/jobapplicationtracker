import React, { useState, useEffect } from 'react';
import DashboardCards from '../components/DashboardCards';
import JobTable from '../components/JobTable';
import { getJobs } from '../services/api';
import { AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setIsLoading(true);
      const data = await getJobs();
      setJobs(data);
    } catch (err) { console.error(err);
      setError('Failed to fetch job applications. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const calculateStats = () => {
    return {
      total: jobs.length,
      applied: jobs.filter(j => j.status === 'Applied').length,
      interview: jobs.filter(j => j.status === 'Interview Scheduled').length,
      selected: jobs.filter(j => j.status === 'Selected' || j.status === 'Offer Received').length,
      rejected: jobs.filter(j => j.status === 'Rejected').length,
    };
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex items-center text-red-700">
        <AlertCircle className="w-6 h-6 mr-3" />
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's an overview of your job hunt.</p>
        </div>
      </div>
      
      <DashboardCards stats={calculateStats()} />
      
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Recent Applications</h2>
        </div>
        <JobTable jobs={jobs.slice(0, 5)} isDashboard={true} onDelete={() => {}} />
      </div>
    </div>
  );
};

export default Dashboard;
