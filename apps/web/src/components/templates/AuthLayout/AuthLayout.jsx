import React from 'react';

// Decorative Chain Link SVG Component matching Code Connect logo style
const DecorativeChain = ({ className = '' }) => (
  <svg
    className={className}
    width="340"
    height="420"
    viewBox="0 0 200 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Link 1 */}
    <rect
      x="20"
      y="20"
      width="90"
      height="160"
      rx="45"
      stroke="currentColor"
      strokeWidth="20"
      strokeLinecap="round"
      className="text-zinc-800/25"
    />
    {/* Link 2 */}
    <rect
      x="90"
      y="100"
      width="90"
      height="160"
      rx="45"
      stroke="currentColor"
      strokeWidth="20"
      strokeLinecap="round"
      className="text-zinc-800/25"
    />
  </svg>
);

export const AuthLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full bg-[#080A0E] flex items-center justify-center overflow-hidden py-12 px-4 select-none">
      {/* Decorative Background Elements */}
      <DecorativeChain className="absolute -top-12 -left-12 rotate-[25deg] transform scale-75 md:scale-100 transition-transform duration-700 hover:scale-[1.05]" />
      <DecorativeChain className="absolute -bottom-16 -right-16 rotate-[25deg] transform scale-75 md:scale-100 transition-transform duration-700 hover:scale-[1.05]" />

      {/* Grid light overlay for subtle texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Radial glow for premium look */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brand-green/3 blur-[120px] -top-40 -left-40 pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brand-green/3 blur-[120px] -bottom-40 -right-40 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 w-full flex justify-center items-center">
        {children}
      </div>
    </div>
  );
};
