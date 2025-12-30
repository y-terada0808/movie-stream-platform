import { ReactNode } from 'react';
import Link from 'next/link';

interface CardProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export default function Card({
  children,
  href,
  className = '',
  onClick,
  variant = 'default',
  interactive = true,
  padding = 'none',
}: CardProps) {
  const variantStyles = {
    default: 'bg-[var(--background-secondary)] border border-[var(--border)]',
    elevated: 'bg-[var(--background-secondary)] shadow-[var(--shadow-md)]',
    outlined: 'bg-transparent border border-[var(--border-light)]',
  };

  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
  };

  const interactiveStyles = interactive
    ? `
        cursor-pointer
        transition-all duration-200 ease-out
        hover:border-[var(--border-hover)]
        hover:bg-[var(--background-tertiary)]
        hover:shadow-[var(--shadow-lg)]
        hover:-translate-y-1
        active:scale-[0.99]
        group
      `
    : '';

  const baseStyles = `
    rounded-xl overflow-hidden
    ${variantStyles[variant]}
    ${paddingStyles[padding]}
    ${interactiveStyles}
  `;

  const combinedClassName = `${baseStyles} ${className}`.replace(/\s+/g, ' ').trim();

  if (href) {
    return (
      <Link href={href} className={combinedClassName} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <div className={combinedClassName} onClick={onClick}>
      {children}
    </div>
  );
}
