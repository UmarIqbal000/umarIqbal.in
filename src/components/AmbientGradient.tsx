import React from 'react';

export type AmbientGradientVariant = 'hero' | 'footer' | 'header' | 'backdrop';

interface AmbientGradientProps {
  variant?: AmbientGradientVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<AmbientGradientVariant, string> = {
  hero: 'grainy-aura-hero',
  footer: 'grainy-aura-footer',
  header: 'grainy-aura-header',
  backdrop: 'grainy-aura',
};

export const AmbientGradient: React.FC<AmbientGradientProps> = ({
  variant = 'hero',
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`grain-texture pointer-events-none select-none overflow-hidden ${VARIANT_CLASSES[variant]} ${className}`}
    />
  );
};
