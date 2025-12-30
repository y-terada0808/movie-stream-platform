import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  icon,
  iconPosition = 'left',
  fullWidth = false,
}: ButtonProps) {
  const baseStyles = `
    relative inline-flex items-center justify-center font-medium 
    transition-all duration-200 ease-out
    focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]
    disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
    active:scale-[0.98]
  `;

  const variantStyles = {
    primary: `
      bg-[var(--accent)] text-[var(--background)] 
      hover:bg-[var(--accent-hover)] 
      shadow-[0_2px_8px_rgba(16,185,129,0.25)]
      hover:shadow-[0_4px_16px_rgba(16,185,129,0.35)]
    `,
    secondary: `
      bg-[var(--background-tertiary)] text-[var(--foreground)]
      hover:bg-[var(--background-elevated)]
      border border-[var(--border)]
    `,
    outline: `
      bg-transparent text-[var(--foreground)]
      border-2 border-[var(--border-light)] 
      hover:border-[var(--accent)] hover:text-[var(--accent)]
    `,
    ghost: `
      bg-transparent text-[var(--foreground-secondary)]
      hover:bg-[var(--background-tertiary)] hover:text-[var(--foreground)]
    `,
  };

  const sizeStyles = {
    sm: 'px-3.5 py-2 text-sm rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-lg gap-2',
    lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  const combinedClassName = `
    ${baseStyles} 
    ${variantStyles[variant]} 
    ${sizeStyles[size]} 
    ${widthStyle}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={combinedClassName} aria-disabled={disabled}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
      className={combinedClassName}
    >
      {content}
    </button>
  );
}
