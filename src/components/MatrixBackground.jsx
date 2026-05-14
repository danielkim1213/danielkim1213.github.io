import { useEffect, useRef } from 'react';

const LATIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '1234567890';
const SPECIAL = '!@#$%^&*';
const ALPHABET = LATIN + NUMBERS + SPECIAL;
const COLUMNS = 60;

export default function MatrixBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    let raindrop = Array.from({ length: COLUMNS }, () => 1);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = Math.max(
        window.innerHeight,
        document.documentElement?.scrollHeight ?? window.innerHeight
      );
      raindrop = Array.from({ length: COLUMNS }, () => 1);
    };

    const draw = () => {
      const fontSize = canvas.width / COLUMNS;
      context.fillStyle = 'rgba(255, 255, 255, 0.06)';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = 'rgba(13, 148, 136, 0.14)';
      context.font = `${fontSize}px JetBrains Mono, monospace`;

      for (let i = 0; i < raindrop.length; i += 1) {
        const char = ALPHABET.charAt(Math.floor(Math.random() * ALPHABET.length));
        context.fillText(char, i * fontSize, raindrop[i] * fontSize);
        if (raindrop[i] * fontSize > canvas.height && Math.random() > 0.98) {
          raindrop[i] = 0;
        }
        raindrop[i] += 1;
      }
    };

    resize();
    window.addEventListener('resize', resize);
    const intervalId = window.setInterval(draw, 36);

    return () => {
      window.removeEventListener('resize', resize);
      window.clearInterval(intervalId);
    };
  }, []);

  return <canvas ref={canvasRef} className="matrix-canvas" aria-hidden="true" />;
}
