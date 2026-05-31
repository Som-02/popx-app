import React, { useRef } from 'react';
import './AccountSettings.css';

const CameraIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 17C14.2091 17 16 15.2091 16 13C16 10.7909 14.2091 9 12 9C9.79086 9 8 10.7909 8 13C8 15.2091 9.79086 17 12 17Z"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AccountSettings = ({ userData }) => {
  const fileInputRef = useRef(null);

  const name = userData?.fullName || 'Marry Doe';
  const email = userData?.email || 'Marry@Gmail.Com';

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="screen account-screen">
      {/* Header */}
      <div className="account-header">
        <h2 className="account-header-title">Account Settings</h2>
      </div>

      <div className="account-divider-top" />

      {/* Profile Section */}
      <div className="account-profile-section">
        <div className="profile-row">
          <div className="avatar-wrapper">
            <div className="avatar">
              <img
                src={require('../assets/profile.png')}
                alt="Profile"
                className="avatar-img"
              />
            </div>
            <button
              className="camera-btn"
              onClick={handleCameraClick}
              aria-label="Change profile picture"
            >
              <CameraIcon />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
            />
          </div>
          <div className="profile-info">
            <p className="profile-name">{name}</p>
            <p className="profile-email">{email}</p>
          </div>
        </div>

        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>

      <div className="account-divider-bottom" />
    </div>
  );
};

export default AccountSettings;
