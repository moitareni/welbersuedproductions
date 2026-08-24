import React from 'react';

export interface AnimatedOutlineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  children: React.ReactNode;
}

export const AnimatedOutlineButton: React.FC<AnimatedOutlineButtonProps> = ({
  href,
  className = '',
  children,
  ...props
}) => {
  const baseClasses = "group relative overflow-hidden inline-flex items-center justify-center bg-transparent border border-white/30 text-white transition-colors duration-500 hover:border-white";
  
  const content = (
    <>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-white rounded-full scale-0 group-hover:scale-100 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] z-0"></div>
      <div className="relative z-10 flex items-center justify-center gap-2.5 group-hover:text-onyx transition-colors duration-500 w-full h-full">
        {children}
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`} {...(props as any)}>
        {content}
      </a>
    );
  }

  return (
    <button className={`${baseClasses} ${className}`} {...props}>
      {content}
    </button>
  );
};
