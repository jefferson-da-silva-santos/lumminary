import { useState, type ReactNode } from 'react';
import './ShineWrapper.css';

interface ShineWrapperProps {
  children: ReactNode;
  duration?: number;
  width?: string;
  height?: string;
  angle?: number;
  startX?: number;
  endX?: number; 
  shineColor?: string;
  shineWidth?: string;
  blur?: string;
}

export const ShineWrapper = ({
  children,
  duration = 1.3,
  width = '6rem',
  height = '400%',
  angle = -6,
  startX = 26,
  endX = -26,
  shineColor = 'rgba(255, 255, 255, 0.2)',
  shineWidth = '100%',
  blur = '7px',
}: ShineWrapperProps) => {
  const [isHover, setIsHover] = useState(false);

  const handleMouseEnter = () => setIsHover(true);
  const handleMouseLeave = () => {
    setTimeout(() => setIsHover(false), duration * 1000);
  };

  const containerStyles = {
    '--container-width': width,
    '--container-height': height,
  } as React.CSSProperties;

  const overlayStyles = {
    '--shine-angle': `${angle}deg`,
    '--shine-start-x': `${startX}rem`, 
    '--shine-end-x': `${endX}rem`, 
    '--shine-color': shineColor,
    '--shine-width': shineWidth,
    '--shine-blur': blur,
    'animationDuration': `${duration}s`,
  } as React.CSSProperties;

  return (
    <div
      className="shine-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={containerStyles}
    >
      {isHover && <div className="shines-overlay" style={overlayStyles}></div>}
      {children}
    </div>
  );
};