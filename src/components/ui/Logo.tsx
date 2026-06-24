import React from 'react';

export interface LogoProps {
  variant?: 'full' | 'icon' | 'text';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function FlameIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full ${className}`}
    >
      {/* Orange Flame (Back/Left) */}
      <path
        d="M8.5 20C8.5 20 4.5 16 4.5 11.5C4.5 7 8.5 2.5 8.5 2.5C8.5 2.5 7.5 6 8 9C8.5 12 11.5 14 11.5 17.5C11.5 19 10 20 8.5 20Z"
        fill="url(#campfire-orange)"
      />
      {/* Charcoal/Dark Flame (Front/Right) */}
      <path
        d="M14.5 21.5C14.5 21.5 9.5 17 9.5 12C9.5 7 14.5 2 14.5 2C14.5 2 13 6 14 9.5C15 13 18.5 15 18.5 19C18.5 20.7 16.5 21.5 14.5 21.5Z"
        fill="currentColor"
        className="text-foreground/95"
      />
      <defs>
        <linearGradient
          id="campfire-orange"
          x1="4.5"
          y1="2.5"
          x2="11.5"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF8F3D" />
          <stop stopColor="#E65F2B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ variant = 'full', size = 'md', className = '' }: LogoProps) {
  // Define dimensions based on size prop
  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-sm tracking-tight',
    md: 'text-lg tracking-tight',
    lg: 'text-2xl tracking-tight',
  };

  const gapSizes = {
    sm: 'gap-1.5',
    md: 'gap-2',
    lg: 'gap-2.5',
  };

  const showIcon = variant === 'full' || variant === 'icon';
  const showText = variant === 'full' || variant === 'text';

  return (
    <div className={`inline-flex items-center ${gapSizes[size]} select-none ${className}`}>
      {showIcon && (
        <div className={`${iconSizes[size]} flex-shrink-0 transition-transform duration-200 ease-out group-hover:scale-105`}>
          <FlameIcon />
        </div>
      )}
      
      {showText && (
        <span 
          aria-label="Campfire" 
          className={`font-bold text-foreground font-heading inline-flex items-baseline leading-none ${textSizes[size]}`}
        >
          <span aria-hidden="true">Campf</span>
          <span aria-hidden="true" className="relative inline-flex justify-center select-none align-baseline">
            ı
            <span 
              className="absolute bg-primary rounded-full" 
              style={{
                width: '0.22em',
                height: '0.22em',
                top: '-0.06em',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            />
          </span>
          <span aria-hidden="true">re</span>
        </span>
      )}
    </div>
  );
}
