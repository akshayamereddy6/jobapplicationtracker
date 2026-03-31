import React, { useState } from 'react';
import JobTable from '../components/JobTable';
import { searchJobsByCompany, getJobsByStatus, deleteJob } from '../services/api';
import { Search, Filter, AlertCircle, CheckCircle } from 'lucide-react';

const SearchFilter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    try {
      setIsLoading(true);
      setError(null);
      setFilterStatus('');
      const data = await searchJobsByCompany(searchQuery);
      setJobs(data);
    } catch (err) { console.error(err);
      setError('Could not fetch search results.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilter = async (e) => {
    e.preventDefault();
    if (!filterStatus) return;

    try {
      setIsLoading(true);
      setError(null);
      setSearchQuery('');
      const data = await getJobsByStatus(filterStatus);
      setJobs(data);
    } catch (err) { console.error(err);
      setError('Could not fetch filtered results.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      setSuccessMsg('Job application deleted successfully.');
      setJobs(jobs.filter(job => job.id !== id));
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) { console.error(err);
      setError('Failed to delete job application.');
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Search & Filter</h1>
        <p className="text-gray-500 mt-1">Find specific job applications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4 flex items-center text-gray-800">
            <Search className="w-5 h-5 mr-2 text-blue-600" />
            Search by Company
          </h2>
          <form onSubmit={handleSearch} className="flex space-x-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Enter company name..."
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Search
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4 flex items-center text-gray-800">
            <Filter className="w-5 h-5 mr-2 text-purple-600" />
            Filter by Status
          </h2>
          <form onSubmit={handleFilter} className="flex space-x-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
            >
              <option value="">Select status...</option>
              <option value="Applied">Applied</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
              <option value="Rejected">Rejected</option>
              <option value="Selected">Selected</option>
              <option value="Offer Received">Offer Received</option>
            </select>
            <button
              type="submit"
              className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Filter
            </button>
          </form>
        </div>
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
        jobs.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Results</h2>
            <JobTable jobs={jobs} onDelete={handleDelete} isDashboard={false} />
          </div>
        )
      )}
    </div>
  );
};

export default SearchFilter;
