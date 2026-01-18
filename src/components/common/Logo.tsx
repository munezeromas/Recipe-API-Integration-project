import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Plate base */}
      <circle cx="50" cy="55" r="35" fill="#15803d" opacity="0.2" />
      
      {/* Main plate */}
      <ellipse cx="50" cy="55" rx="40" ry="8" fill="#15803d" />
      
      {/* Fork on left */}
      <g transform="translate(20, 30)">
        <rect x="0" y="0" width="3" height="35" fill="#15803d" rx="1.5" />
        <rect x="5" y="0" width="2" height="20" fill="#15803d" rx="1" />
        <rect x="8" y="0" width="2" height="20" fill="#15803d" rx="1" />
        <rect x="11" y="0" width="2" height="20" fill="#15803d" rx="1" />
      </g>
      
      {/* Spoon on right */}
      <g transform="translate(65, 30)">
        <rect x="5" y="0" width="3" height="35" fill="#15803d" rx="1.5" />
        <ellipse cx="6.5" cy="0" rx="6" ry="8" fill="#15803d" />
      </g>
      
      {/* Letter M in the center */}
      <text
        x="50"
        y="60"
        fontSize="28"
        fontWeight="bold"
        fill="white"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
      >
        M
      </text>
    </svg>
  );
};
