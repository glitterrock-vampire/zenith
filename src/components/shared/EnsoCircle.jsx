import React from 'react';

export default function EnsoCircle({ className = "w-12 h-12", strokeWidth = 2 }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Enso - imperfect zen circle */}
      <path 
        d="M85 50 Q85 20 50 15 Q15 15 15 50 Q15 85 50 85 Q80 85 82 55" 
        stroke="currentColor" 
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}