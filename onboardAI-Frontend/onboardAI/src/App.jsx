import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./Navbar.jsx";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Dashboard from "./Pages/Dashboard/Dashboard.jsx";
import Documents from "./Pages/Documents/Documents.jsx";
import Login from "./Pages/Login/Login.jsx";
import Profile from "./Pages/Profile/Profile.jsx";
import RoleManagement from "./Pages/RoleManagement/RoleManagement.jsx";
import Summaries from "./Pages/Summaries/Summaries.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import apiService from "./services/api.js";

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  useEffect(() => {
    validateToken();
  }, []);

  const validateToken = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      // Test if token is valid by making a simple API call
      await apiService.request('/api/health');
      setIsLoggedIn(true);
    } catch (error) {
      // Token is invalid, clear it
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsLoggedIn(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isLoggedIn && !isLoginPage) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      {!isLoginPage && <Navbar onLogout={handleLogout} />}
      <div style={{ paddingTop: isLoginPage ? "0px" : "70px" }}>
        <Routes>
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/documents" element={
            <ProtectedRoute requiredRole="PROJECT_LEAD">
              <Documents />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={<Profile onLogout={handleLogout} />} />
          <Route path="/role-management" element={
            <ProtectedRoute requiredRole="PROJECT_LEAD">
              <RoleManagement />
            </ProtectedRoute>
          } />
          <Route path="/summaries" element={<Summaries />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
