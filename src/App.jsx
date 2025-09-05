import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Layout from './Layout/Layout';
import Dashboard from './pages/Dashboard'; // ✅ Create this component
import Courses from './pages/Courses';  
import VerifyPage from './pages/VerifyPage';   // ✅ Example page
import ResetPass from './pages/ResetPassword';
import HistoryPage from './pages/HistoryPage';
import Customize from './pages/Customize';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
       
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="settings" element={<Customize />} />
        </Route>
        <Route path="/verify" element={<VerifyPage />} />
         <Route path="/resetpass" element={<ResetPass />} />

      </Routes>

    </Router>
  );
}

export default App;
