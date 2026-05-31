import React, { useState } from 'react';
import './Register.css';

const Register = ({ onRegister, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAgencyChange = (value) => {
    setFormData((prev) => ({ ...prev, isAgency: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(formData);
  };

  return (
    <div className="screen register-screen">
      <div className="register-content">
        <div className="register-header">
          <h1 className="register-title">
            Create your<br />
            PopX account
          </h1>
        </div>

        <form className="register-form" onSubmit={handleSubmit} noValidate>

          <div className="field-group">
            <label className="field-label required" htmlFor="reg-fullname">
              Full Name
            </label>
            <input
              id="reg-fullname"
              type="text"
              name="fullName"
              className="field-input"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

          <div className="field-group">
            <label className="field-label required" htmlFor="reg-phone">
              Phone number
            </label>
            <input
              id="reg-phone"
              type="tel"
              name="phone"
              className="field-input"
              placeholder="Marry Doe"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
            />
          </div>

          <div className="field-group">
            <label className="field-label required" htmlFor="reg-email">
              Email address
            </label>
            <input
              id="reg-email"
              type="email"
              name="email"
              className="field-input"
              placeholder="Marry Doe"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="field-group">
            <label className="field-label required" htmlFor="reg-password">
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              name="password"
              className="field-input"
              placeholder="Marry Doe"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="reg-company">
              Company name
            </label>
            <input
              id="reg-company"
              type="text"
              name="companyName"
              className="field-input"
              placeholder="Marry Doe"
              value={formData.companyName}
              onChange={handleChange}
              autoComplete="organization"
            />
          </div>

          <div className="agency-group">
            <p className="agency-question">
              Are you an Agency?<span className="required-star">*</span>
            </p>
            <div className="radio-options">
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={() => handleAgencyChange('yes')}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                <span className="radio-text">Yes</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={() => handleAgencyChange('no')}
                  className="radio-input"
                />
                <span className="radio-custom"></span>
                <span className="radio-text">No</span>
              </label>
            </div>
          </div>

          <div className="register-footer">
            <button type="submit" className="btn btn-primary">
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
