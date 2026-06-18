import React, { useState } from 'react';
import { FormField } from '../../molecules/FormField';
import { Checkbox } from '../../atoms/Checkbox';
import { Link } from '../../atoms/Link';
import { Button } from '../../atoms/Button';
import { SocialButton } from '../../molecules/SocialButton';

export const LoginForm = ({ onLoginSuccess, onNavigateToRegister }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!identifier.trim()) {
      newErrors.identifier = 'Email ou usuário é obrigatório.';
    }
    if (!password) {
      newErrors.password = 'Senha é obrigatória.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    console.log('Login Submitted:', { identifier, password, rememberMe });
    if (onLoginSuccess) {
      onLoginSuccess({ identifier, password, rememberMe });
    }
  };

  const handleSocialLogin = (platform) => {
    console.log(`Social Login via ${platform}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[360px] mx-auto flex flex-col space-y-5">
      <FormField
        label="Email ou usuário"
        id="identifier"
        placeholder="usuario123"
        value={identifier}
        onChange={(e) => {
          setIdentifier(e.target.value);
          if (errors.identifier) setErrors({ ...errors, identifier: '' });
        }}
        error={errors.identifier}
        required
      />

      <div className="flex flex-col space-y-2">
        <FormField
          label="Senha"
          id="password"
          type="password"
          placeholder="******"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors({ ...errors, password: '' });
          }}
          error={errors.password}
          required
        />
        
        <div className="flex items-center justify-between pt-1">
          <Checkbox
            label="Lembrar-me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            id="remember-me"
          />
          <Link href="#forgot" onClick={() => console.log('Forgot Password clicked')}>
            Esqueci a senha
          </Link>
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        icon="arrow-right"
        className="mt-2"
      >
        Login
      </Button>

      {/* Divider */}
      <div className="flex items-center my-6">
        <div className="flex-grow border-t border-zinc-800"></div>
        <span className="px-3 text-xs text-zinc-500 font-medium whitespace-nowrap">
          ou entre com outras contas
        </span>
        <div className="flex-grow border-t border-zinc-800"></div>
      </div>

      {/* Social Login Buttons */}
      <div className="flex items-center justify-center space-x-6">
        <SocialButton
          icon="github"
          label="Github"
          onClick={() => handleSocialLogin('Github')}
        />
        <SocialButton
          icon="gmail"
          label="Gmail"
          onClick={() => handleSocialLogin('Gmail')}
        />
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col items-center pt-4 space-y-2">
        <span className="text-zinc-500 text-xs font-semibold">
          Ainda não tem conta?
        </span>
        <Link
          variant="primary"
          icon="clipboard"
          onClick={() => {
            console.log('Navigate to Register clicked');
            if (onNavigateToRegister) onNavigateToRegister();
          }}
        >
          Crie seu cadastro!
        </Link>
      </div>
    </form>
  );
};
