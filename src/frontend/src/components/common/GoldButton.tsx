import { ReactNode } from 'react';
import { Button } from '../ui/button';

interface GoldButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
  variant?: 'outline' | 'filled';
  className?: string;
}

export default function GoldButton({
  children,
  onClick,
  disabled,
  type = 'button',
  variant = 'outline',
  className = '',
}: GoldButtonProps) {
  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`gold-button ${variant === 'filled' ? 'gold-button-filled' : ''} ${className}`}
    >
      {children}
    </Button>
  );
}
