import React from 'react';
import { Icon } from '../Icon';

export const Button = ({
  children,
  type = 'button',
  variant = 'primary', // 'primary' (green) or 'social'
  icon,
  iconPosition = 'right',
  className = '',
  disabled = false,
  ...props
}) => {
  const baseStyle = "flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green focus:ring-offset-brand-dark disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "w-full py-3 px-4 bg-brand-green hover:bg-brand-green-hover text-brand-dark text-base shadow-lg shadow-brand-green/20 active:scale-[0.98]",
    social: "flex flex-col items-center justify-center p-3 rounded-full hover:bg-zinc-800/80 border border-zinc-700/50 bg-zinc-900/40 transition-colors duration-200 active:scale-[0.95]"
  };

  const renderIcon = () => {
    if (!icon) return null;
    return <Icon name={icon} size={20} className={iconPosition === 'left' ? 'mr-2' : 'ml-2'} />;
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && iconPosition === 'left' && renderIcon()}
      <span>{children}</span>
      {icon && iconPosition === 'right' && renderIcon()}
    </button>
  );
};
