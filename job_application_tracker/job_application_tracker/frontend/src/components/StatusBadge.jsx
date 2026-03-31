import React from 'react';

const StatusBadge = ({ status }) => {
  const getBadgeStyle = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Interview Scheduled':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Selected':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Offer Received':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getBadgeStyle(status)}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
