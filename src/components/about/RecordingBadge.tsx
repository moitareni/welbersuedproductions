import React from 'react';

interface RecordingBadgeProps {
  text?: string;
  className?: string;
  variant?: 'pill' | 'minimal';
}

export const RecordingBadge: React.FC<RecordingBadgeProps> = ({
  text = 'TÁ GRAVANDO?',
  className = '',
  variant = 'pill',
}) => {
  const isMinimal = variant === 'minimal';

  const containerClasses = isMinimal
    ? `inline-flex items-center gap-2 ${className}`
    : `inline-flex items-center gap-2.5 px-3 py-1 border border-white/10 bg-onyx-400/80 backdrop-blur-sm ${className}`;

  const textClasses = isMinimal
    ? 'text-[11px] tracking-[0.25em] text-brand-red uppercase font-normal'
    : 'text-[11px] tracking-[0.25em] text-platinum uppercase font-normal';

  return (
    <div className={containerClasses}>
      <span className="rec-led" aria-hidden="true" />
      <span className={textClasses}>{text}</span>
    </div>
  );
};
