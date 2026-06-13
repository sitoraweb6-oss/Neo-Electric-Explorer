import React from 'react';

// Core Attribution Component
interface CoreAttributionProps {
  variant?: 'footer' | 'floating';
}

export default function CoreAttribution({ variant = 'footer' }: CoreAttributionProps) {
  if (variant === 'floating') {
    return (
      <div 
        className="hidden md:flex fixed bottom-6 right-6 z-50 pointer-events-none select-none"
        id="sitora-attribution-floating"
      >
        <div 
          className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/90 hover:bg-neutral-950 text-white border border-neutral-800 shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.25)] hover:border-blue-500/40"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
            Developed by{' '}
            <a
              href="https://sitora.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-400 font-bold transition-colors cursor-pointer"
              id="sitora-link-floating"
            >
              Sitora Web
            </a>
          </span>
        </div>
      </div>
    );
  }

  // Footer layout variant
  return (
    <div 
      className="inline-flex items-center gap-2.5 py-1.5 px-3.5 rounded-lg bg-neutral-100 border border-neutral-200 select-none transition-all duration-300 hover:border-neutral-300 hover:shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
      id="sitora-attribution-footer"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
      <span className="text-[11px] font-mono tracking-wider text-neutral-500 uppercase">
        Developed by{' '}
        <a
          href="https://sitora.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-900 hover:text-blue-600 font-bold transition-all hover:underline decoration-blue-600/30 underline-offset-4 cursor-pointer"
          id="sitora-link-footer"
        >
          Sitora Web
        </a>
      </span>
    </div>
  );
}
