import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AddJob from './pages/AddJob';
import ViewApplications from './pages/ViewApplications';
import UpdateJob from './pages/UpdateJob';
import SearchFilter from './pages/SearchFilter';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import authService from './services/authService';

function App() {
  const [user, setUser] = useState(authService.getCurrentUser());

  useEffect(() => {
    // Poll for user changes in localStorage (simple way for this app)
    const interval = setInterval(() => {
      const currentUser = authService.getCurrentUser();
      if (JSON.stringify(currentUser) !== JSON.stringify(user)) {
        setUser(currentUser);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <RegisterPage />} />
        
        <Route path="*" element={
          user ? (
            <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
              <Sidebar />
              <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 pb-12 pt-8 px-8">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/add" element={<AddJob />} />
                  <Route path="/applications" element={<ViewApplications />} />
                  <Route path="/update/:id" element={<UpdateJob />} />
                  <Route path="/search" element={<SearchFilter />} />
                </Routes>
              </main>
            </div>
          ) : (
            <Navigate to="/login" />
          )
        } />
      </Routes>
    </Router>
  );
}

export default App;
