import React, { useState } from 'react';
import { BRAND_INFO } from '../data/landingData';
import { PROJECT_PHOTOS } from '../data/photos';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  lightMode?: boolean; // For dark footers
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = true,
  lightMode = false,
}) => {
  const [imgError, setImgError] = useState(false);

  const logoSrc = PROJECT_PHOTOS.logo;

  // Sizes setup
  const logoHeightClass = size === 'sm' ? 'h-10' : size === 'lg' ? 'h-16' : 'h-12';
  const badgeSizeClass = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-12 h-12';

  return (
    <div className={`flex items-center gap-3 group select-none ${className}`}>
      {/* 1. Try rendering image logo from PROJECT_PHOTOS.logo */}
      {logoSrc && !imgError ? (
        <div className="relative flex items-center">
          <img
            src={logoSrc}
            alt={BRAND_INFO.name}
            onError={() => setImgError(true)}
            className={`${logoHeightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-xs`}
          />
        </div>
      ) : (
        /* 2. Fallback stylized badge if image fails or hasn't been uploaded yet */
        <div
          className={`${badgeSizeClass} rounded-full bg-emerald-800 text-amber-300 border-2 border-emerald-700 flex items-center justify-center font-black shadow-md group-hover:scale-105 transition-transform overflow-hidden shrink-0`}
        >
          <span className={size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl'}>
            🥒
          </span>
        </div>
      )}

      {/* Brand Text Header */}
      <div>
        <div className="flex items-center gap-1.5">
          <span
            className={`font-extrabold tracking-tight font-serif ${
              size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            } ${lightMode ? 'text-amber-100' : 'text-emerald-950'}`}
          >
            {BRAND_INFO.name}
          </span>
          <span
            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block ${
              lightMode
                ? 'bg-emerald-800 text-amber-300 border border-emerald-700'
                : 'bg-amber-200 text-emerald-900'
            }`}
          >
            Artesanal
          </span>
        </div>
        {showTagline && (
          <p
            className={`text-xs font-medium hidden xs:block ${
              lightMode ? 'text-stone-300' : 'text-emerald-800/80'
            }`}
          >
            {BRAND_INFO.tagline}
          </p>
        )}
      </div>
    </div>
  );
};
