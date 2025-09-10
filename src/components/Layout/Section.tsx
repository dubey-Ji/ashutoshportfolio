import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  fullHeight?: boolean;
}

export const Section = ({ 
  id, 
  title, 
  subtitle, 
  children, 
  className,
  fullHeight = false
}: SectionProps) => {
  return (
    <section 
      id={id} 
      className={cn(
        'portfolio-section',
        fullHeight && 'min-h-screen flex flex-col justify-center',
        className
      )}
    >
      <div className="portfolio-container">
        {(title || subtitle) && (
          <div className="text-center mb-12 animate-fade-in-up">
            {subtitle && (
              <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {title}
              </h2>
            )}
          </div>
        )}
        <div className="animate-fade-in-up">
          {children}
        </div>
      </div>
    </section>
  );
};