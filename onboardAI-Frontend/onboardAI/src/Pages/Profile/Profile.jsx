import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileForm from "./Components/ProfileForm";
import ChangePassword from "./Components/ChangePassword";
import "./Profile.css";

function Profile({ onLogout }) {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>Edit Profile</h1>
        <p>Manage your personal information and account settings</p>
      </div>
      
      <div className="profile-container">
        <div className="profile-wrapper">
          <ProfileForm />
          
          <div className="button-row">
            <button 
              className="change-password-btn"
              onClick={() => setShowPasswordModal(true)}
            >
              Change Password
            </button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
          
          {showPasswordModal && (
            <div className="password-modal">
              <ChangePassword onClose={() => setShowPasswordModal(false)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
