import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Briefcase, Search, LogOut } from 'lucide-react';
import authService from '../services/authService';

const Sidebar = () => {
  return (
    <div className="flex flex-col w-64 h-screen bg-gray-900 text-white shadow-xl">
      <div className="flex items-center justify-center h-20 border-b border-gray-800">
        <h1 className="text-xl font-bold tracking-wider text-blue-400">Job Tracker Pro</h1>
      </div>
      <div className="flex flex-col flex-1 p-4 space-y-2 mt-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center p-3 rounded-lg transition-colors ${
              isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`
          }
        >
          <LayoutDashboard className="w-5 h-5 mr-3" />
          Dashboard
        </NavLink>
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `flex items-center p-3 rounded-lg transition-colors ${
              isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`
          }
        >
          <PlusCircle className="w-5 h-5 mr-3" />
          Add Job
        </NavLink>
        <NavLink
          to="/applications"
          className={({ isActive }) =>
            `flex items-center p-3 rounded-lg transition-colors ${
              isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`
          }
        >
          <Briefcase className="w-5 h-5 mr-3" />
          Applications
        </NavLink>
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `flex items-center p-3 rounded-lg transition-colors ${
              isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`
          }
        >
          <Search className="w-5 h-5 mr-3" />
          Search & Filter
        </NavLink>
      </div>
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={() => {
            authService.logout();
            window.location.href = '/login';
          }}
          className="flex items-center w-full p-3 rounded-lg text-red-400 hover:bg-gray-800 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
