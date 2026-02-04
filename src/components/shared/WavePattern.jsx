import React from 'react';

export default function WavePattern({ className = "w-full h-8" }) {
  return (
    <svg 
      viewBox="0 0 200 20" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      {/* Seigaiha wave pattern */}
      <pattern id="wave" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
        <path 
          d="M0 10 Q5 0 10 10 Q15 20 20 10" 
          stroke="currentColor" 
          strokeWidth="0.5"
          fill="none"
          opacity="0.3"
        />
      </pattern>
      <rect width="200" height="20" fill="url(#wave)" />
    </svg>
  );
}