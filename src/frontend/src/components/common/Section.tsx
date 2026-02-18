import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: 'cream' | 'white' | 'estate-green';
}

export default function Section({
  children,
  id,
  className = '',
  background = 'white',
}: SectionProps) {
  const bgClass = {
    cream: 'bg-cream',
    white: 'bg-white',
    'estate-green': 'bg-estate-green',
  }[background];

  return (
    <section id={id} className={`section-padding ${bgClass} ${className}`}>
      {children}
    </section>
  );
}
