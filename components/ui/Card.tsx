import { ReactNode } from 'react';
import Link from 'next/link';

interface CardProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}

export default function Card({
  children,
  href,
  className = '',
  onClick,
}: CardProps) {
  const baseStyles =
    'bg-white rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-lg';

  const combinedClassName = `${baseStyles} ${className}`;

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

