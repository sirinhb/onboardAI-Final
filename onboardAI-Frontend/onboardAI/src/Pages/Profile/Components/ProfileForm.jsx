import { useState } from "react";

function ProfileForm() {
  const [profileImage, setProfileImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="profile-form">
      <div className="profile-picture">
        <div className="avatar-circle">
          {profileImage ? (
            <img src={profileImage} alt="Profile" className="profile-img" />
          ) : null}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
            id="profile-upload"
          />
          <label htmlFor="profile-upload" className="edit-icon">
            ✏️
          </label>
        </div>
      </div>

      <div className="form-fields">
        <div className="field">
          <label>Name:</label>
          <input type="text" />
        </div>

        <div className="field">
          <label>Date of Birth:</label>
          <input type="date" />
        </div>

        <div className="field">
          <label>Email:</label>
          <input type="email" />
        </div>

        <div className="field">
          <label>Phone Number:</label>
          <input type="tel" />
        </div>

        <div className="field">
          <label>Address:</label>
          <input type="text" />
        </div>
      </div>


    </div>
  );
}

export default ProfileForm;
