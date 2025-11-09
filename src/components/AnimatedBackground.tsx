import { useState, useEffect } from 'react';

export function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Mouse-following stars that gather around cursor */}
      {Array.from({ length: 30 }).map((_, i) => {
        const size = Math.random() * 2 + 1;
        const baseLeft = Math.random() * 100;
        const baseTop = Math.random() * 100;
        const attraction = Math.random() * 50 + 20; // How much they're attracted to mouse
        
        return (
          <div
            key={`mouse-star-${i}`}
            className="absolute bg-primary/60 rounded-full animate-pulse transition-all duration-700 ease-out"
            style={{
              width: size + 'px',
              height: size + 'px',
              top: baseTop + '%',
              left: baseLeft + '%',
              animationDuration: Math.random() * 2 + 1 + 's',
              animationDelay: Math.random() * 1 + 's',
              transform: `translate(${(mousePosition.x * 100 - baseLeft) * attraction / 100}px, ${(mousePosition.y * 100 - baseTop) * attraction / 100}px)`,
            }}
          />
        );
      })}

      {/* Regular floating stars that ignore mouse */}
      {Array.from({ length: 60 }).map((_, i) => {
        const size = Math.random() * 3 + 1;
        const floatDirection = Math.random() > 0.5 ? 1 : -1;
        
        return (
          <div
            key={`float-star-${i}`}
            className="absolute bg-primary/30 rounded-full animate-pulse"
            style={{
              width: size + 'px',
              height: size + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 3 + 2 + 's',
              animationDelay: Math.random() * 2 + 's',
              animation: `
                pulse ${Math.random() * 3 + 2}s ease-in-out infinite ${Math.random() * 2}s,
                starFloat${floatDirection > 0 ? 'Up' : 'Down'} ${Math.random() * 8 + 6}s ease-in-out infinite ${Math.random() * 4}s
              `
            }}
          />
        );
      })}

      {/* Subtle mouse-attracted twinkling stars */}
      {Array.from({ length: 15 }).map((_, i) => {
        const baseLeft = Math.random() * 100;
        const baseTop = Math.random() * 100;
        const attraction = Math.random() * 30 + 10;
        
        return (
          <div
            key={`mouse-twinkle-${i}`}
            className="absolute transition-all duration-1000 ease-out"
            style={{
              top: baseTop + '%',
              left: baseLeft + '%',
              transform: `translate(${(mousePosition.x * 100 - baseLeft) * attraction / 100}px, ${(mousePosition.y * 100 - baseTop) * attraction / 100}px)`,
              animation: `twinkle ${Math.random() * 4 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + 's'
            }}
          >
            <div className="w-2 h-2 bg-accent-purple/70 rounded-full"></div>
          </div>
        );
      })}

      {/* Moving gradient orbs */}
      <div className="floating-orb floating-orb-1"></div>
      <div className="floating-orb floating-orb-2"></div>
      <div className="floating-orb floating-orb-3"></div>
    </div>
  );
}