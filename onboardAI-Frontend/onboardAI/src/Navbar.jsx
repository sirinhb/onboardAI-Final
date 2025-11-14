import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";
import logoImg from "./assets/logo.png";

const OnboardAILogo = () => (
  <img src={logoImg} alt="OnboardAI" className="navbar-logo-img" />
);

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  
  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Dashboard';
      case '/documents': return 'Manage Documents';
      case '/summaries': return 'Summary Generator';
      case '/role-management': return 'Manager Users';
      case '/profile': return 'Edit Profile';
      default: return 'OnboardAI';
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">
          <OnboardAILogo />
        </Link>
      </div>
      <div className="navbar-title">{getPageTitle()}</div>
      <div className="navbar-menu">
        <button 
          className="hamburger-btn"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          ☰
        </button>
        {isDropdownOpen && (
          <div className="dropdown-menu">
            <Link to="/" onClick={() => setIsDropdownOpen(false)}>Dashboard</Link>
            <Link to="/summaries" onClick={() => setIsDropdownOpen(false)}>Summary Generator</Link>
            <Link to="/documents" onClick={() => setIsDropdownOpen(false)}>Manage Documents</Link>
            <Link to="/role-management" onClick={() => setIsDropdownOpen(false)}>Manage Users</Link>
            <Link to="/profile" onClick={() => setIsDropdownOpen(false)}>Edit Profile</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
