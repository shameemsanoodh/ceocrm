import { ReactNode, useEffect, useState, useRef } from 'react';

interface ZoomContainerProps {
  children: ReactNode;
  isActive: boolean;
  onAnimationComplete?: () => void;
}

export function ZoomContainer({ children, isActive, onAnimationComplete }: ZoomContainerProps) {
  const [zoomClass, setZoomClass] = useState('');
  const prevChildrenRef = useRef(children);

  useEffect(() => {
    if (isActive && children !== prevChildrenRef.current) {
      // Zoom in animation
      setZoomClass('zoom-in-enter');
      prevChildrenRef.current = children;
      
      const timer = setTimeout(() => {
        setZoomClass('zoom-in-enter-active');
      }, 50);
      
      const completeTimer = setTimeout(() => {
        setZoomClass('zoom-in-enter-complete');
        onAnimationComplete?.();
      }, 400);

      return () => {
        clearTimeout(timer);
        clearTimeout(completeTimer);
      };
    }
  }, [children, isActive, onAnimationComplete]);

  return (
    <div className={`zoom-container ${zoomClass}`}>
      {children}
    </div>
  );
}

interface ZoomCardProps {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  delay?: number;
}

export function ZoomCard({ children, onClick, className = '', delay = 0 }: ZoomCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`
        zoom-card
        ${isVisible ? 'zoom-card-visible' : 'zoom-card-hidden'}
        ${isHovered ? 'zoom-card-hover' : ''}
        ${className}
      `}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Prezi-style zoom effect component
interface PreziZoomProps {
  active: boolean;
  children: ReactNode;
}

export function PreziZoom({ active, children }: PreziZoomProps) {
  const [state, setState] = useState<'entering' | 'active' | 'exiting'>('exiting');

  useEffect(() => {
    if (active) {
      setState('entering');
      const timer = setTimeout(() => setState('active'), 50);
      return () => clearTimeout(timer);
    } else {
      setState('exiting');
    }
  }, [active]);

  return (
    <div 
      className={`
        prezi-zoom 
        prezi-${state}
      `}
    >
      {children}
    </div>
  );
}

// Card that zooms out when clicked
interface ZoomOutCardProps {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  isSelected?: boolean;
}

export function ZoomOutCard({ children, onClick, className = '', isSelected }: ZoomOutCardProps) {
  return (
    <div
      className={`
        prezi-card
        ${isSelected ? 'prezi-card-selected' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

// Animated container that scales and translates
interface UniverseZoomProps {
  level: number;
  children: ReactNode;
}

export function UniverseZoom({ level, children }: UniverseZoomProps) {
  const scale = 1 - (level * 0.15);
  const translateZ = level * 50;
  
  return (
    <div 
      className="universe-zoom"
      style={{
        transform: `perspective(2000px) translateZ(${translateZ}px) scale(${scale})`,
        opacity: 1 - (level * 0.2),
      }}
    >
      {children}
    </div>
  );
}
