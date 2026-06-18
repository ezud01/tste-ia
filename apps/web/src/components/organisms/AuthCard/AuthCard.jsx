import React from 'react';

export const AuthCard = ({
  bannerSrc,
  title,
  description,
  children,
  className = ''
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row w-full max-w-[800px] bg-[#15191C]/90 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-2xl shadow-black/80 backdrop-blur-md mx-4 md:mx-0 ${className}`}
    >
      {/* Left Side: Banner */}
      {bannerSrc && (
        <div className="w-full md:w-[48%] p-4 md:p-6 flex-shrink-0">
          <div className="relative h-[220px] md:h-[460px] w-full rounded-xl overflow-hidden shadow-md border border-zinc-800/30">
            <img
              src={bannerSrc}
              alt="Code Connect Banner"
              className="w-full h-full object-cover select-none"
              onError={(e) => {
                console.error("Failed to load banner image:", bannerSrc);
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      )}

      {/* Right Side: Form Content */}
      <div className="flex-grow flex flex-col justify-center p-6 md:p-10 text-left">
        <div className="w-full max-w-[340px] mx-auto">
          {title && (
            <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-zinc-400 text-sm mb-6 font-medium">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </div>
  );
};
