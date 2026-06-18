import React from 'react';
import { LoginPage } from './components/pages/LoginPage';

function App() {
  const handleLoginSuccess = (data) => {
    console.log('Login successful on App level:', data);
  };

  const handleNavigateToRegister = () => {
    console.log('Navigate to Register on App level');
  };

  return (
    <LoginPage
      onLoginSuccess={handleLoginSuccess}
      onNavigateToRegister={handleNavigateToRegister}
    />
  );
}

export default App;
