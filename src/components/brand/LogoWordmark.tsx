import React from 'react';
import { LogoMark } from './LogoMark';

export interface LogoWordmarkProps {
  markSize?: number;
  textSize?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'white';
  showTagline?: boolean;
  className?: string;
}

export const LogoWordmark: React.FC<LogoWordmarkProps> = ({
  markSize = 38,
  textSize = 'md',
  variant = 'light',
  showTagline = false,
  className = ''
}) => {
  const textColors = {
    light: 'text-white',
    dark: 'text-[#273C2D]',
    white: 'text-white'
  };

  const fontSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <LogoMark size={markSize} variant={variant === 'dark' ? 'full-color' : 'full-color'} />
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-extrabold tracking-tight font-sans ${fontSizes[textSize]} ${textColors[variant]}`}>
            Khetify
          </span>
          <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#F2A33C] text-[#273C2D]">
            India
          </span>
        </div>
        {showTagline && (
          <span className="text-xs text-emerald-100 font-medium mt-0.5">
            Get the farm work done.
          </span>
        )}
      </div>
    </div>
  );
};
