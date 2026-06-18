import React from 'react';
import { Input } from '../../atoms/Input';

export const FormField = ({
  label,
  id,
  error,
  className = '',
  ...inputProps
}) => {
  return (
    <div className={`flex flex-col text-left w-full ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-zinc-300 text-sm font-medium mb-2 transition-colors duration-200"
        >
          {label}
        </label>
      )}
      <Input id={id} error={!!error} {...inputProps} />
      {error && (
        <span className="text-red-400 text-xs mt-1.5 font-medium">
          {error}
        </span>
      )}
    </div>
  );
};
