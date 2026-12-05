import { useState } from 'react';
import './Hearts.css';

// Corações flutuando ao fundo. Puramente decorativo.
export default function Hearts({ count = 18 }) {
  const [hearts] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      left: `${((i + Math.random()) / count) * 100}%`,
      fontSize: `${12 + Math.random() * 22}px`,
      animationDuration: `${9 + Math.random() * 10}s`,
      animationDelay: `${-Math.random() * 19}s`,
    }))
  );

  return (
    <div className="hearts" aria-hidden="true">
      {hearts.map((style, i) => (
        <span key={i} style={style}>
          ♥
        </span>
      ))}
    </div>
  );
}
