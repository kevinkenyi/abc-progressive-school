import React from 'react';
import { Link } from 'react-router';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'outlined-blue' | 'ghost-white';
  children: React.ReactNode;
  href?: string;
}

export function Button({ variant = 'gold', children, href, className = '', ...props }: ButtonProps) {
  const baseStyles = "px-6 py-3 transition-all duration-200 inline-block text-center cursor-pointer border no-underline";
  
  const variantStyles = {
    'gold': "bg-[#C8A84B] text-white border-[#C8A84B] hover:bg-[#B59840]",
    'outlined-blue': "bg-transparent text-[#1A5CB8] border-[#1A5CB8] hover:bg-[#1A5CB8] hover:text-white",
    'ghost-white': "bg-transparent text-white border-white hover:bg-white hover:text-[#0E2D5B]"
  };

  const styles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    // Check if it's an external link
    if (href.startsWith('http') || href.startsWith('mailto:')) {
      return (
        <a href={href} className={styles} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    
    // Use React Router Link for internal navigation
    return (
      <Link to={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}