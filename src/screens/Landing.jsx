import React from 'react';
import './Landing.css';

const Landing = ({ onCreateAccount, onLogin }) => {
  return (
    <div className="screen landing-screen">
      <div className="landing-content">
        <div className="landing-text">
          <h1 className="landing-title">Welcome to PopX</h1>
          <p className="landing-subtitle">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>
        </div>
        <div className="landing-actions">
          <button
            className="btn btn-primary"
            onClick={onCreateAccount}
          >
            Create Account
          </button>
          <button
            className="btn btn-secondary"
            onClick={onLogin}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
