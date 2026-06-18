import React from 'react';
import { Icon } from '../Icon';

export const Checkbox = ({
  label,
  checked,
  onChange,
  className = '',
  id,
  ...props
}) => {
  return (
    <label className={`flex items-center space-x-2.5 cursor-pointer select-none group ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          id={id}
          className="sr-only"
          {...props}
        />
        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
          checked
            ? 'border-brand-green bg-brand-green text-brand-dark'
            : 'border-zinc-500 group-hover:border-brand-green bg-transparent'
        }`}>
          {checked && <Icon name="checkbox-checked" size={14} />}
        </div>
      </div>
      {label && (
        <span className="text-zinc-400 text-sm font-medium group-hover:text-zinc-200 transition-colors duration-200">
          {label}
        </span>
      )}
    </label>
  );
};
