import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
}

export function QuantumBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * window.devicePixelRatio;
      canvas.height = h * window.devicePixelRatio;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      setWidth(w);
      setHeight(h);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    if (width === 0 || height === 0) return;

    const newParticles: Particle[] = [];
    const particleCount = Math.min(Math.floor((width * height) / 15000), 150);

    const colors = [
      'rgba(14, 165, 233,',
      'rgba(217, 70, 239,',
      'rgba(249, 115, 22,',
      'rgba(34, 211, 238,',
      'rgba(168, 85, 247,',
    ];

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
      });
    }

    setParticles(newParticles);
  }, [width, height]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      if (!ctx || !canvasRef.current) return;

      ctx.clearRect(0, 0, width * window.devicePixelRatio, height * window.devicePixelRatio);
      ctx.save();
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      const currentParticles = [...particles];

      currentParticles.forEach((p, i) => {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.min(100 / (dist + 50), 0.02);

        p.vx += dx * influence * 0.001;
        p.vy += dy * influence * 0.001;

        p.vx *= 0.99;
        p.vy *= 0.99;

        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (p.x < -50) p.x = width + 50;
        if (p.x > width + 50) p.x = -50;
        if (p.y < -50) p.y = height + 50;
        if (p.y > height + 50) p.y = -50;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.opacity})`;
        ctx.fill();

        if (p.size > 1.5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
          gradient.addColorStop(0, `${p.color} ${p.opacity * 0.3})`);
          gradient.addColorStop(1, `${p.color} 0)`);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        for (let j = i + 1; j < currentParticles.length; j++) {
          const p2 = currentParticles[j];
          const dx2 = p2.x - p.x;
          const dy2 = p2.y - p.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          if (dist2 < 120) {
            const lineOpacity = (1 - dist2 / 120) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(14, 165, 233, ${lineOpacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      particles.forEach((p, i) => {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.min(100 / (dist + 50), 0.02);

        particles[i].vx += dx * influence * 0.001;
        particles[i].vy += dy * influence * 0.001;
        particles[i].vx *= 0.99;
        particles[i].vy *= 0.99;
        particles[i].x += particles[i].vx;
        particles[i].y += particles[i].vy;
        particles[i].rotation += particles[i].rotationSpeed;

        if (particles[i].x < -50) particles[i].x = width + 50;
        if (particles[i].x > width + 50) particles[i].x = -50;
        if (particles[i].y < -50) particles[i].y = height + 50;
        if (particles[i].y > height + 50) particles[i].y = -50;
      });

      ctx.restore();
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particles, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="quantum-canvas"
      aria-hidden="true"
    />
  );
}

export function QuantumOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="orb-glow bg-gradient-to-br from-quantum-400/20 to-plasma-500/10"
        style={{
          width: '600px',
          height: '600px',
          top: '-200px',
          right: '-200px',
        }}
      />
      <div
        className="orb-glow orb-glow-2 bg-gradient-to-br from-plasma-400/15 to-orange-400/10"
        style={{
          width: '500px',
          height: '500px',
          bottom: '-150px',
          left: '-150px',
        }}
      />
      <div
        className="orb-glow orb-glow-3 bg-gradient-to-br from-cyan-400/10 to-quantum-500/15"
        style={{
          width: '400px',
          height: '400px',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        className="orb-glow bg-gradient-to-br from-quantum-500/5 to-transparent"
        style={{
          width: '800px',
          height: '800px',
          bottom: '-400px',
          right: '-400px',
          opacity: '0.15',
        }}
      />
    </div>
  );
}

export function GridPattern() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 opacity-30"
      aria-hidden="true"
      style={{
        backgroundImage: `
          linear-gradient(rgba(14, 165, 233, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(14, 165, 233, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        animation: 'particleDrift 60s linear infinite',
      }}
    />
  );
}