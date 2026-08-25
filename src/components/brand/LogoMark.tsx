import React from 'react';

export interface LogoMarkProps {
  size?: number; // e.g. 32, 48, 64, 128, 256
  variant?: 'full-color' | 'white' | 'monochrome';
  className?: string;
}

export const LogoMark: React.FC<LogoMarkProps> = ({
  size = 48,
  variant = 'full-color',
  className = ''
}) => {
  // Brand Colors
  const greenPrimary = variant === 'white' ? '#FFFFFF' : '#36513D';
  const greenDark = variant === 'white' ? '#EBF2EC' : '#273C2D';
  const goldAccent = variant === 'white' ? '#FFFFFF' : '#F2A33C';
  const goldLight = variant === 'white' ? '#FFFFFF' : '#F7BE6D';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Khetify Logo Mark"
    >
      {/* Background Container Badge */}
      <rect width="100" height="100" rx="28" fill={greenPrimary} />

      {/* Subtle Field Row Pattern in Background */}
      <path
        d="M15 82 C 35 78, 65 78, 85 82"
        stroke="white"
        strokeOpacity="0.12"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M20 90 C 40 86, 60 86, 80 90"
        stroke="white"
        strokeOpacity="0.08"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Vertical Trunk of 'K' (Representing Farm Path & Stability) */}
      <rect x="24" y="20" width="14" height="60" rx="7" fill={goldAccent} />

      {/* Top Branch of 'K' (Rising Sprout / Field Row Line) */}
      <path
        d="M36 48 L66 22 C 69 19.5 74 21.5 74 25.5 V 27.5 C 74 29.5 73 31.5 71 33 L47 54 Z"
        fill="white"
      />

      {/* Bottom Branch of 'K' (Ground Field Path / Furrow Line) */}
      <path
        d="M44 46 L70 70 C 72.5 72.3 74 74.5 74 76.5 V 77.5 C 74 81 70 82.5 67 80 L36 53 Z"
        fill={goldLight}
      />

      {/* Center Growth Leaf Accenting Node */}
      <circle cx="31" cy="27" r="3.5" fill={greenDark} />
      <path
        d="M66 22 C 68 18, 74 18, 76 22"
        stroke={goldAccent}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};
