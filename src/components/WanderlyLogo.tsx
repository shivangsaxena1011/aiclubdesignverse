import React from 'react';
import { CompassMark } from './CompassMark';

interface WanderlyLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const WanderlyLogo: React.FC<WanderlyLogoProps> = ({
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const iconSize =
    size === 'sm' ? 'h-6 w-6' : size === 'lg' ? 'h-9 w-9' : 'h-7 w-7';
  const textSize =
    size === 'sm'
      ? 'text-base tracking-[0.22em]'
      : size === 'lg'
      ? 'text-2xl tracking-[0.24em]'
      : 'text-lg tracking-[0.24em]';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <CompassMark
        className={`${iconSize} shrink-0 transition-transform duration-700 ease-out group-hover:rotate-45`}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-serif font-semibold uppercase ${textSize}`}>
          WANDERLY
        </span>
        {showTagline && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em] opacity-70">
            CURATED TRAVEL
          </span>
        )}
      </span>
    </span>
  );
};
