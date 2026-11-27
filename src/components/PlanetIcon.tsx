import React from 'react';

interface PlanetIconProps {
  size?: number;
  className?: string;
}

/**
 * Bold Retro-Futuristic Pop Ringed Planet SVG icon (replaces all Venus symbols).
 */
export const PlanetIcon: React.FC<PlanetIconProps> = ({ size = 22, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Back orbital ring */}
    <path
      d="M5.5 21.5C2.5 19.2 4.6 13.8 11.2 10.6C17.8 7.4 25.4 7.3 27.6 10.1"
      stroke="#16161A"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Planet sphere */}
    <circle cx="16" cy="16" r="8.2" fill="#6EC1E4" stroke="#16161A" strokeWidth="2.4" />
    {/* Glossy specular crescent */}
    <path
      d="M11.6 13.2C12.5 11.1 14.4 9.9 16.7 9.9"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Front tilted Pop Orange ring */}
    <path
      d="M27.6 10.1C29.8 12.9 26.8 18.2 20.4 21.3C14 24.4 7.7 23.8 5.5 21.5"
      stroke="#FF6B2C"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M27.6 10.1C29.8 12.9 26.8 18.2 20.4 21.3C14 24.4 7.7 23.8 5.5 21.5"
      stroke="#16161A"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="1 0"
    />
    {/* Tiny satellite dot */}
    <circle cx="26.5" cy="22.5" r="2.1" fill="#FFFFFF" stroke="#16161A" strokeWidth="1.6" />
  </svg>
);
