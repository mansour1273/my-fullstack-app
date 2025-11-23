import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PatientForm from './pages/PatientForm';
import PatientsList from './pages/PatientsList';
import SessionForm from './pages/SessionForm';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/patient-form" element={<PatientForm />} />
            <Route path="/patients-list" element={<PatientsList />} />
            <Route path="/session-form" element={<SessionForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;