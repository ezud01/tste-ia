import React from 'react';
import { Icon } from '../Icon';

export const Link = ({
  children,
  href = '#',
  variant = 'secondary', // 'primary' (green) or 'secondary' (grey)
  icon,
  iconPosition = 'right',
  className = '',
  onClick,
  ...props
}) => {
  const baseStyle = "inline-flex items-center hover:underline focus:outline-none focus:ring-1 focus:ring-brand-green focus:ring-offset-1 focus:ring-offset-brand-dark rounded transition-colors duration-200";
  
  const variants = {
    primary: "text-brand-green font-semibold text-base",
    secondary: "text-zinc-400 hover:text-zinc-200 text-sm"
  };

  const renderIcon = () => {
    if (!icon) return null;
    return (
      <Icon
        name={icon}
        size={variant === 'primary' ? 18 : 14}
        className={iconPosition === 'left' ? 'mr-1.5' : 'ml-1.5'}
      />
    );
  };

  return (
    <a
      href={href}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick(e);
        }
      }}
      {...props}
    >
      {icon && iconPosition === 'left' && renderIcon()}
      <span>{children}</span>
      {icon && iconPosition === 'right' && renderIcon()}
    </a>
  );
};
