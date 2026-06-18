import React from 'react';
import { Icon } from '../../atoms/Icon';

export const SocialButton = ({
  icon,
  label,
  onClick,
  className = '',
  ...props
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col items-center justify-center w-20 h-20 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800/40 hover:border-brand-green/30 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-brand-green/50 ${className}`}
      {...props}
    >
      <Icon
        name={icon}
        size={26}
        className="text-zinc-400 group-hover:text-white transition-colors duration-200"
      />
      <span className="text-xs font-semibold text-zinc-400 group-hover:text-zinc-300 mt-2 transition-colors duration-200">
        {label}
      </span>
    </button>
  );
};
