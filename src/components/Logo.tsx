import React from 'react';

interface LogoProps {
  className?: string;
  collapsed?: boolean;
}

export default function Logo({ className = "", collapsed = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon */}
      <div className="w-10 h-10 bg-[#D2FC31] rounded-xl flex items-center justify-center shrink-0 overflow-hidden relative">
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-full h-full"
        >
          {/* Black shape */}
          <path 
            d="M 30 25 C 30 20 35 20 40 20 L 55 20 C 75 20 85 35 85 50 C 85 65 75 80 55 80 L 40 80 C 35 80 30 80 30 75 Z" 
            fill="#111111" 
          />
          {/* Lime green cutout */}
          <path 
            d="M 35 30 C 35 28 38 28 40 28 C 48 28 55 35 55 50 C 55 65 48 72 40 72 C 38 72 35 72 35 70 Z" 
            fill="#D2FC31" 
          />
        </svg>
      </div>
      
      {/* Text */}
      {!collapsed && (
        <span className="text-3xl font-extrabold text-[#111111] tracking-tight" style={{ fontFamily: 'Rethink Sans, sans-serif' }}>
          Bitobbu
        </span>
      )}
    </div>
  );
}
