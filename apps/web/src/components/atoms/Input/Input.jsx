import React from 'react';

export const Input = React.forwardRef(({
  type = 'text',
  className = '',
  error = false,
  ...props
}, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={`w-full py-3 px-4 rounded-lg bg-[#808590] text-zinc-900 placeholder-zinc-700 text-sm font-medium border border-transparent focus:outline-none focus:bg-[#9297a3] focus:border-brand-green/80 focus:ring-2 focus:ring-brand-green/20 transition-all duration-200 ${
        error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
      } ${className}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';
