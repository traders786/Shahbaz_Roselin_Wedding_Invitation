import React, { useMemo } from 'react';

const PETAL_COLORS = ['#6f0a20', '#8e1930', '#a73546', '#5b0718'];

export const MaroonPetals: React.FC = () => {
  const petals = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const size = 7 + ((i * 3) % 9);
        return {
          id: i,
          left: `${(i * 4.7 + 2) % 98}%`,
          width: `${size}px`,
          height: `${Math.round(size * 1.45)}px`,
          background: PETAL_COLORS[i % PETAL_COLORS.length],
          opacity: 0.24 + (i % 4) * 0.08,
          drift: `${-65 + ((i * 29) % 130)}px`,
          duration: `${10 + (i % 6) * 2}s`,
          delay: `${-(i * 1.4)}s`,
        };
      }),
    []
  );

  return (
    <div aria-hidden="true">
      {petals.map((p) => (
        <i
          key={p.id}
          className="floating-petal"
          style={
            {
              left: p.left,
              width: p.width,
              height: p.height,
              background: p.background,
              opacity: p.opacity,
              '--drift': p.drift,
              animationDuration: p.duration,
              animationDelay: p.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
