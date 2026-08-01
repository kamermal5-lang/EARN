import React, { useEffect, useRef } from 'react';

export type MatrixColorTheme = 'emerald' | 'cyan' | 'amber';

interface MatrixBackgroundProps {
  theme: MatrixColorTheme;
  speed?: number;
  density?: number;
}

export const MatrixBackground: React.FC<MatrixBackgroundProps> = ({
  theme = 'emerald',
  speed = 1.2,
  density = 1.0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();

    const charSet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>{}[]+-$#@%&*!=?//\\EXCL_RWDS_SECURE_TOKEN_2543633';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * -100);
    }

    const getColor = (alpha: number, isHead = false): string => {
      if (isHead) return `rgba(255, 255, 255, ${alpha})`;
      switch (theme) {
        case 'cyan':
          return `rgba(6, 182, 212, ${alpha})`;
        case 'amber':
          return `rgba(245, 158, 11, ${alpha})`;
        case 'emerald':
        default:
          return `rgba(16, 185, 129, ${alpha})`;
      }
    };

    const draw = () => {
      // Semi-transparent dark background for trail effect
      ctx.fillStyle = 'rgba(10, 15, 26, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Skip some columns based on density
        if (i % 3 === 0 && density < 0.8) continue;

        const charIndex = Math.floor(Math.random() * charSet.length);
        const char = charSet[charIndex];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Check distance to mouse for interactive glow
        let extraAlpha = 0;
        if (mouseRef.current.active) {
          const dx = x - mouseRef.current.x;
          const dy = y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            extraAlpha = (180 - dist) / 180 * 0.65;
          }
        }

        // Draw character
        const isHead = Math.random() < 0.08;
        ctx.fillStyle = getColor(0.7 + extraAlpha, isHead);
        ctx.fillText(char, x, y);

        // Reset drop to top of screen randomly
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i] += speed;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      setCanvasSize();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme, speed, density]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
    />
  );
};
