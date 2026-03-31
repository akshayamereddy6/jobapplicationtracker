import React from 'react';
import { Briefcase, CheckCircle, Clock, XCircle, Award } from 'lucide-react';

const DashboardCards = ({ stats }) => {
  const cards = [
    { title: 'Total Applications', value: stats.total, icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Applied', value: stats.applied, icon: Clock, color: 'text-gray-600', bg: 'bg-gray-100' },
    { title: 'Interview Scheduled', value: stats.interview, icon: Award, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Selected / Offer', value: stats.selected, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Rejected', value: stats.rejected, icon: XCircle, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition-transform hover:-translate-y-1">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
              <h3 className="text-3xl font-bold text-gray-900">{card.value}</h3>
            </div>
            <div className={`p-4 rounded-full ${card.bg}`}>
              <Icon className={`w-8 h-8 ${card.color}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardCards;
