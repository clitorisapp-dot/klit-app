import React from 'react';

interface BrandLogoProps {
  className?: string;       // Custom classes for container styling
  showText?: boolean;       // Whether to show the "Clit." text
  textSize?: string;        // Text size (default is text-3xl or tailored)
  size?: number | string;   // Size of the flower graphic
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showText = true,
  textSize = 'text-[#a21a3c]', // Exactly matching the burgundy/wine red in the logo image
  size = 64,
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      {/* Dynamic SVG Orchid Flower Logo */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="select-none filter drop-shadow-[0_4px_12px_rgba(199,36,77,0.15)] hover:scale-105 transition-transform duration-300 ease-out cursor-pointer"
      >
        <defs>
          {/* Green Leaf Gradients */}
          <linearGradient id="leafGradLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9fb383" />
            <stop offset="100%" stopColor="#6e7d58" />
          </linearGradient>
          <linearGradient id="leafGradRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a3b887" />
            <stop offset="100%" stopColor="#697753" />
          </linearGradient>

          {/* Outer Lateral Petal Gradients */}
          <linearGradient id="petalLateralGradLeft" x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0%" stopColor="#fca5b5" />
            <stop offset="50%" stopColor="#fdcdd5" />
            <stop offset="100%" stopColor="#e87087" />
          </linearGradient>
          <linearGradient id="petalLateralGradRight" x1="1" y1="0.5" x2="0" y2="0.5">
            <stop offset="0%" stopColor="#fca5b5" />
            <stop offset="50%" stopColor="#fdcdd5" />
            <stop offset="100%" stopColor="#e87087" />
          </linearGradient>

          {/* Upper Crown Petal Gradients */}
          <linearGradient id="upperPetalOuter" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#f87b92" />
            <stop offset="40%" stopColor="#e14463" />
            <stop offset="100%" stopColor="#b5223e" />
          </linearGradient>
          <linearGradient id="upperPetalMid" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#faaab9" />
            <stop offset="60%" stopColor="#f15b78" />
            <stop offset="100%" stopColor="#cc2544" />
          </linearGradient>
          <linearGradient id="upperPetalInner" x1="0.5" y1="0.5" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fdd2da" />
            <stop offset="100%" stopColor="#f58097" />
          </linearGradient>

          {/* Bottom Petal Gradients */}
          <linearGradient id="bottomPetalGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#e23356" />
            <stop offset="50%" stopColor="#c51939" />
            <stop offset="100%" stopColor="#81061d" />
          </linearGradient>

          {/* Core Anatomical Elements */}
          <linearGradient id="coreHoodGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#fce4e8" />
            <stop offset="100%" stopColor="#f89cb1" />
          </linearGradient>
          <linearGradient id="coreLipsGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#efaec1" />
            <stop offset="50%" stopColor="#df4763" />
            <stop offset="100%" stopColor="#ae0f2b" />
          </linearGradient>
          <linearGradient id="coreBudGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ff9fae" />
          </linearGradient>
        </defs>

        {/* ==================== 1. GREEN LEAVES (BACKGROUND) ==================== */}
        {/* Top Left Leaf */}
        <path
          d="M 250,210 C 210,130 110,100 130,170 C 145,210 200,220 250,210 Z"
          fill="url(#leafGradLeft)"
          opacity="0.9"
        />
        {/* Top Right Leaf */}
        <path
          d="M 250,210 C 290,130 390,100 370,170 C 355,210 300,220 250,210 Z"
          fill="url(#leafGradRight)"
          opacity="0.9"
        />
        {/* Bottom Left Leaf */}
        <path
          d="M 250,210 C 200,260 90,320 110,260 C 120,230 190,210 250,210 Z"
          fill="url(#leafGradLeft)"
          opacity="0.8"
        />
        {/* Bottom Right Leaf */}
        <path
          d="M 250,210 C 300,260 410,320 390,260 C 380,230 310,210 250,210 Z"
          fill="url(#leafGradRight)"
          opacity="0.8"
        />

        {/* ==================== 2. LARGE LATERAL PINK PETALS ==================== */}
        {/* Left Lateral Petal */}
        <path
          d="M 250,210 C 120,100 30,180 75,230 C 110,270 190,250 250,210 Z"
          fill="url(#petalLateralGradLeft)"
        />
        {/* Right Lateral Petal */}
        <path
          d="M 250,210 C 380,100 470,180 425,230 C 390,270 310,250 250,210 Z"
          fill="url(#petalLateralGradRight)"
        />

        {/* ==================== 3. UPPER CROWN PETALS (LAYERED) ==================== */}
        {/* Outer Top Petal */}
        <path
          d="M 250,45 C 190,95 190,195 250,210 C 310,195 310,95 250,45 Z"
          fill="url(#upperPetalOuter)"
        />
        {/* Mid Top Petal */}
        <path
          d="M 250,70 C 205,115 205,195 250,210 C 295,195 295,115 250,70 Z"
          fill="url(#upperPetalMid)"
        />
        {/* Inner Top Petal */}
        <path
          d="M 250,110 C 220,140 220,195 250,210 C 280,195 280,140 250,110 Z"
          fill="url(#upperPetalInner)"
        />

        {/* ==================== 4. BOTTOM PETALS (DRAPING) ==================== */}
        {/* Bottom Left Petal */}
        <path
          d="M 250,210 C 200,260 145,365 200,375 C 245,385 245,280 250,210 Z"
          fill="url(#bottomPetalGrad)"
        />
        {/* Bottom Right Petal */}
        <path
          d="M 250,210 C 300,260 355,365 300,375 C 255,385 255,280 250,210 Z"
          fill="url(#bottomPetalGrad)"
        />
        {/* Bottom Center Small Tassel */}
        <path
          d="M 250,250 C 230,280 225,360 250,388 C 275,360 270,280 250,250 Z"
          fill="url(#bottomPetalGrad)"
          opacity="0.9"
        />

        {/* ==================== 5. INNER ANATOMICAL VESTIBULE (CORE) ==================== */}
        {/* Elegant Outer Hood / Labia Majora Styling */}
        <path
          d="M 250,140 C 190,190 190,290 250,345 C 310,290 310,190 250,140 Z"
          fill="url(#coreHoodGrad)"
          className="filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.15)]"
        />
        
        {/* Vibrant Inner Lip Fold / Labia Minora Styling */}
        <path
          d="M 250,185 C 215,220 215,290 250,325 C 285,290 285,220 250,185 Z"
          fill="url(#coreLipsGrad)"
        />

        {/* Central anatomical clitoris gland / Glowing heart bud */}
        <path
          d="M 250,170 C 238,185 240,205 250,210 C 260,205 262,185 250,170 Z"
          fill="url(#coreBudGrad)"
          className="animate-pulse"
        />
        
        {/* Subtle highlights and cleft definitions */}
        <line x1="250" y1="210" x2="250" y2="300" stroke="#fca5b5" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
      </svg>

      {/* Decorative Serif Text branding */}
      {showText && (
        <div className="mt-2 select-none">
          <span className={`font-serif font-extrabold tracking-tight block ${textSize}`}>
            Clit<span className="text-[#a21a3c] font-sans">.</span>
          </span>
        </div>
      )}
    </div>
  );
};
