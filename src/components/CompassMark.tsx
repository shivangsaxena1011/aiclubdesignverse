import React from 'react';

interface CompassMarkProps {
  className?: string;
}

export const CompassMark: React.FC<CompassMarkProps> = ({ className = 'w-7 h-7' }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer hairline degree bezel */}
      <circle
        cx="20"
        cy="20"
        r="18"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      {/* Inner compass ring */}
      <circle
        cx="20"
        cy="20"
        r="13.75"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Cardinal ticks in Burnt Coral */}
      <path
        d="M20 2V5.5M20 34.5V38M2 20H5.5M34.5 20H38"
        stroke="#E97853"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Ordinal hairline ticks */}
      <path
        d="M7.3 7.3L9.6 9.6M30.4 30.4L32.7 32.7M32.7 7.3L30.4 9.6M9.6 30.4L7.3 32.7"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Compass rose four-point star */}
      <path
        d="M20 6.5L23.1 16.9L33.5 20L23.1 23.1L20 33.5L16.9 23.1L6.5 20L16.9 16.9L20 6.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Faceted Burnt Coral North-East pointer */}
      <path d="M20 6.5L23.1 16.9L20 20V6.5Z" fill="#E97853" />
      {/* Faceted South-West counterbalance */}
      <path
        d="M20 33.5L16.9 23.1L20 20V33.5Z"
        fill="currentColor"
        fillOpacity="0.35"
      />
      {/* Center pivot jewel */}
      <circle
        cx="20"
        cy="20"
        r="2.1"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="#E97853"
        strokeWidth="1.25"
      />
    </svg>
  );
};
