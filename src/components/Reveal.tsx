import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  direction?: RevealDirection;
}

const HIDDEN_TRANSFORM: Record<RevealDirection, string> = {
  up: 'translate-y-7',
  down: '-translate-y-7',
  left: 'translate-x-7',
  right: '-translate-x-7',
  scale: 'scale-[0.96]',
};

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: '820ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${delayMs}ms`,
      }}
      className={`transition-[opacity,transform] will-change-transform ${
        visible ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : `opacity-0 ${HIDDEN_TRANSFORM[direction]}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
