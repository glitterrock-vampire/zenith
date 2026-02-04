import React from 'react';

export default function BambooIcon({ className = "w-6 h-6", strokeWidth = 1.5 }) {
  return (
    <svg 
      viewBox="0 0 50 100" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bamboo stalk */}
      <path 
        d="M25 5 L25 95" 
        stroke="currentColor" 
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Nodes */}
      <path 
        d="M20 25 L30 25" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 1.2}
        strokeLinecap="round"
      />
      <path 
        d="M20 50 L30 50" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 1.2}
        strokeLinecap="round"
      />
      <path 
        d="M20 75 L30 75" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 1.2}
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path 
        d="M25 25 Q35 20 45 25 Q35 30 25 25" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 0.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path 
        d="M25 50 Q15 45 5 50 Q15 55 25 50" 
        stroke="currentColor" 
        strokeWidth={strokeWidth * 0.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}