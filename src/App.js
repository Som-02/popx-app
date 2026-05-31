import React, { useState } from 'react';
import Landing from './screens/Landing';
import Login from './screens/Login';
import Register from './screens/Register';
import AccountSettings from './screens/AccountSettings';
import './components/Shared.css';
import './App.css';
import { useEffect } from 'react';

const SCREENS = {
  LANDING: 'landing',
  LOGIN: 'login',
  REGISTER: 'register',
  ACCOUNT: 'account',
};

function App() {
  const [currentScreen, setCurrentScreen] = useState(SCREENS.LANDING);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const handlePopState = (e) => {
      const screen = e.state?.screen || SCREENS.LANDING;
      setCurrentScreen(screen);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

const navigate = (screen) => {
  window.history.pushState({ screen }, '', '');
  setCurrentScreen(screen);
};

  const handleRegister = (data) => {
    setUserData(data);
    navigate(SCREENS.ACCOUNT);
  };

  const handleLogin = (data) => {
    setUserData(data);
    navigate(SCREENS.ACCOUNT);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case SCREENS.LANDING:
        return (
          <Landing
            onCreateAccount={() => navigate(SCREENS.REGISTER)}
            onLogin={() => navigate(SCREENS.LOGIN)}
          />
        );
      case SCREENS.LOGIN:
        return (
          <Login
            onLogin={handleLogin}
            onBack={() => navigate(SCREENS.LANDING)}
          />
        );
      case SCREENS.REGISTER:
        return (
          <Register
            onRegister={handleRegister}
            onBack={() => navigate(SCREENS.LANDING)}
          />
        );
      case SCREENS.ACCOUNT:
        return <AccountSettings userData={userData} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-wrapper">
      <div className="phone-frame">
        <div className="phone-screen">
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}

export default App;
