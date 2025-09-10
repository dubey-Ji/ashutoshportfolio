import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'tech' | 'level' | 'status';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  className?: string;
  onClick?: () => void;
}

export const CustomBadge = ({ 
  children, 
  variant = 'default', 
  size = 'md',
  icon: Icon,
  className,
  onClick
}: BadgeProps) => {
  const baseClasses = 'portfolio-badge inline-flex items-center gap-1.5 font-medium';
  
  const variants = {
    default: 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground',
    tech: 'bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground',
    level: 'bg-accent text-accent-foreground',
    status: 'bg-success/10 text-success border border-success/20'
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <span
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {Icon && <Icon className="h-3 w-3" />}
      {children}
    </span>
  );
};