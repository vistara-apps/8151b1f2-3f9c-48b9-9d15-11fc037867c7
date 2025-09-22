'use client';

import { useState } from 'react';
import { Strategy } from '../lib/types';
import { Copy, Check } from 'lucide-react';

interface CopyButtonProps {
  strategy: Strategy;
  variant?: 'primary' | 'secondary' | 'disabled';
  size?: 'sm' | 'md' | 'lg';
}

export function CopyButton({ 
  strategy, 
  variant = 'primary', 
  size = 'md' 
}: CopyButtonProps) {
  const [isCopying, setIsCopying] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    if (variant === 'disabled') return;
    
    setIsCopying(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsCopying(false);
    setIsCopied(true);
    
    // Reset after 2 seconds
    setTimeout(() => setIsCopied(false), 2000);
  };

  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const baseClasses = `
    inline-flex items-center space-x-2 rounded-md font-medium 
    transition-all duration-200 ${sizeClasses[size]}
  `;

  if (variant === 'disabled') {
    return (
      <button className={`${baseClasses} copy-button-disabled`} disabled>
        <Copy size={16} />
        <span>Copy</span>
      </button>
    );
  }

  if (isCopied) {
    return (
      <button className={`${baseClasses} bg-dark-success text-white`} disabled>
        <Check size={16} />
        <span>Copied!</span>
      </button>
    );
  }

  const variantClasses = {
    primary: 'copy-button-primary',
    secondary: 'copy-button-secondary',
    disabled: 'copy-button-disabled',
  };

  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]}`}
      onClick={handleCopy}
      disabled={isCopying}
    >
      {isCopying ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Copying...</span>
        </>
      ) : (
        <>
          <Copy size={16} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
