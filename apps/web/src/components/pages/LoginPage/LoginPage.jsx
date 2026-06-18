import React from 'react';
import { AuthLayout } from '../../templates/AuthLayout';
import { AuthCard } from '../../organisms/AuthCard';
import { LoginForm } from '../../organisms/LoginForm';

export const LoginPage = ({ onLoginSuccess, onNavigateToRegister }) => {
  return (
    <AuthLayout>
      <AuthCard
        bannerSrc="/log-banner.png"
        title="Login"
        description="Boas-vindas! Faça seu login."
      >
        <LoginForm
          onLoginSuccess={onLoginSuccess}
          onNavigateToRegister={onNavigateToRegister}
        />
      </AuthCard>
    </AuthLayout>
  );
};
