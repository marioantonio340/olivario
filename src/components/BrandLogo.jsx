import React from 'react';

export function BrandSymbol({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 32 11 A 21 21 0 1 0 53 32"
        stroke="#F2F5F5"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M 35 29 C 35 18 42 11 53 11 C 53 22 46 29 35 29 Z"
        fill="#38A39D"
      />
    </svg>
  );
}

export default function BrandLogo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <BrandSymbol className={compact ? 'w-7 h-7' : 'w-8 h-8'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[-0.03em] text-ice ${
            compact ? 'text-xl' : 'text-[1.35rem]'
          }`}
        >
          Olivario
        </span>
        {!compact && (
          <span className="font-mono text-[9.5px] font-medium tracking-[0.3em] text-petrol mt-0.5 uppercase">
            Software
          </span>
        )}
      </span>
    </span>
  );
}
