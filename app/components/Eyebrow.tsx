import React from 'react';

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <div 
      className={`text-[11px] tracking-[2px] uppercase text-[#C8A84B] mb-4 ${className}`}
      style={{ fontWeight: 400 }}
    >
      {children}
    </div>
  );
}
