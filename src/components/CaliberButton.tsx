import React from 'react';

interface CaliberButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  variant?: 'primary' | 'outline';
}

export function CaliberButton({ 
  children, 
  onClick, 
  href, 
  className = "", 
  type = "button", 
  fullWidth = false,
  variant = 'primary'
}: CaliberButtonProps) {
  const content = (
    <>
      <div className={`inline-flex h-full w-full translate-x-0 items-center justify-center px-6 transition-all duration-300 group-hover:-translate-x-full uppercase tracking-[0.2em] font-medium text-[10px] ${
        variant === 'primary' ? 'bg-black text-gold-500' : 'bg-transparent text-white border border-white/20'
      }`}>
        {children}
      </div>
      <div className='absolute inset-0 inline-flex translate-x-full items-center justify-center bg-gold-500 px-6 text-black transition-all duration-300 group-hover:translate-x-0 uppercase tracking-[0.2em] font-medium text-[10px]'>
        {children}
      </div>
    </>
  );

  const baseClass = `group relative inline-flex h-14 items-center justify-center overflow-hidden border border-gold-500 rounded-none transition-all duration-300 ${fullWidth ? 'w-full' : ''} ${className}`;

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a href={href} onClick={onClick} className={baseClass}>
          {content}
        </a>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}
