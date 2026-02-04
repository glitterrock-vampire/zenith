import React from 'react';

export default function TeaLeafIcon({ className = "w-8 h-8", strokeWidth = 1.5 }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main tea leaf */}
      <path 
        d="M50 10 Q20 30 25 60 Q30 85 50 90 Q70 85 75 60 Q80 30 50 10" 
        stroke="currentColor" 
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center vein */}
      <path 
        d="M50 15 L50 80" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 0.8}
        strokeLinecap="round"
      />
      {/* Side veins */}
      <path 
        d="M50 30 Q38 35 32 45" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
      <path 
        d="M50 30 Q62 35 68 45" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
      <path 
        d="M50 50 Q40 55 35 62" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
      <path 
        d="M50 50 Q60 55 65 62" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />
    </svg>
  );
}