import { useEffect, useState } from 'react';

// Revela o texto letra por letra depois que `started` vira true.
export default function useTypewriter(text, started, { speed = 30, delay = 1200 } = {}) {
  const [length, setLength] = useState(0);
  const done = length >= text.length;

  useEffect(() => {
    if (!started || done) return;
    const timer = setTimeout(() => setLength((n) => n + 1), length === 0 ? delay : speed);
    return () => clearTimeout(timer);
  }, [started, done, length, speed, delay]);

  return {
    output: text.slice(0, length),
    done,
    skip: () => setLength(text.length),
    restart: () => setLength(0),
  };
}
