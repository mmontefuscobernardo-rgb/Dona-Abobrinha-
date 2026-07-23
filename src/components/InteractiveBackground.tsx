import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Leaf, Eye, EyeOff, Layers } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  emoji: string;
  opacity: number;
  rotation: number;
  vRot: number;
  baseX: number;
  baseY: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
  color: string;
}

export const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<'veggies' | 'leaves' | 'sparkles'>('veggies');
  const [isInteractive, setIsInteractive] = useState(true);
  const [showControls, setShowControls] = useState(false);

  // Mouse coordinates state with smooth lerp
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    isHovering: false,
  });

  const particlesRef = useRef<Particle[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Emojis per mode
  const modeEmojis = {
    veggies: ['🥒', '🥕', '🥦', '🥑', '🌽', '🍯', '🍃', '✨', '🥖'],
    leaves: ['🌿', '🍃', '🌱', '☘️', '🌾', '🥬', '✨'],
    sparkles: ['✨', '⭐', '🌟', '🍯', '💛', '❇️', '💫'],
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initialize particles
    const initParticles = () => {
      const count = Math.min(Math.floor((width * height) / 22000), 45); // Responsive density
      const emojis = modeEmojis[mode];

      particlesRef.current = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4 - 0.2, // Slow upward drift
          size: Math.random() * 16 + 18, // 18px - 34px
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          opacity: Math.random() * 0.35 + 0.25, // Soft opacity for readability
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.015,
        };
      });
    };

    initParticles();

    // Resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    // Global mouse position tracker
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false;
    };

    // Click handler to create ripples
    const handleClick = (e: MouseEvent) => {
      if (!isInteractive) return;
      
      const colors = ['rgba(74, 124, 54, 0.25)', 'rgba(229, 169, 60, 0.25)', 'rgba(224, 106, 59, 0.2)'];
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: Math.random() * 120 + 80,
        opacity: 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
      });

      // Scatter nearby particles away on click
      particlesRef.current.forEach((p) => {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 0) {
          const force = (180 - dist) / 180;
          p.vx += (dx / dist) * force * 4;
          p.vy += (dy / dist) * force * 4;
        }
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    // Main animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      const mouse = mouseRef.current;

      // Draw interactive mouse cursor radial glow
      if (mouse.isHovering && isInteractive) {
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          250
        );
        gradient.addColorStop(0, 'rgba(230, 245, 220, 0.45)');
        gradient.addColorStop(0.5, 'rgba(254, 243, 199, 0.25)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 250, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render and update Click Ripples
      ripplesRef.current.forEach((r, index) => {
        r.radius += 2.5;
        r.opacity -= 0.012;

        if (r.opacity <= 0 || r.radius >= r.maxRadius) {
          ripplesRef.current.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = r.opacity;
        ctx.stroke();
        ctx.restore();
      });

      // Update & render particles
      particlesRef.current.forEach((p) => {
        // Drift position
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        // Friction to return to gentle speed
        p.vx *= 0.96;
        p.vy *= 0.96;

        // Add continuous gentle floating velocity
        p.vy -= 0.005;

        // Wrap around screen boundaries
        if (p.x < -40) p.x = width + 40;
        if (p.x > width + 40) p.x = -40;
        if (p.y < -40) p.y = height + 40;
        if (p.y > height + 40) p.y = -40;

        // Interactive Mouse Repulsion / Attraction
        if (isInteractive && mouse.isHovering) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 160;

          if (dist < maxDist && dist > 0) {
            const force = (maxDist - dist) / maxDist;
            const angle = Math.atan2(dy, dx);
            
            // Push particle gently away from mouse
            p.x += Math.cos(angle) * force * 3;
            p.y += Math.sin(angle) * force * 3;
            
            // Add subtle spin when interacted
            p.vRot = (force * 0.04);
          }
        }

        // Draw particle emoji
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, 0, 0);
        ctx.restore();
      });

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mode, isInteractive]);

  return (
    <>
      {/* Fullscreen Interactive Canvas (Non-blocking pointer events) */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700"
        style={{ opacity: isInteractive ? 0.85 : 0.2 }}
      />

      {/* Floating Interactive Background Control Badge (Bottom Left) */}
      <div className="fixed bottom-4 left-4 z-40">
        <div className="relative">
          {showControls ? (
            <div className="bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-emerald-800/20 text-emerald-950 space-y-2.5 animate-fadeIn w-56 text-xs">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                <span className="font-extrabold flex items-center gap-1.5 text-emerald-900">
                  <Sparkles className="w-4 h-4 text-amber-500" /> Fundo Interativo
                </span>
                <button
                  onClick={() => setShowControls(false)}
                  className="text-stone-400 hover:text-stone-700 font-bold px-1"
                >
                  ✕
                </button>
              </div>

              {/* Mode Selection */}
              <div className="space-y-1">
                <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block">
                  Estilo dos Elementos
                </span>
                <div className="grid grid-cols-3 gap-1">
                  <button
                    onClick={() => setMode('veggies')}
                    className={`p-1.5 rounded-lg font-bold text-[11px] flex flex-col items-center gap-0.5 border transition ${
                      mode === 'veggies'
                        ? 'bg-emerald-800 text-amber-200 border-emerald-700'
                        : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                    }`}
                  >
                    <span>🥒</span>
                    <span>Horta</span>
                  </button>

                  <button
                    onClick={() => setMode('leaves')}
                    className={`p-1.5 rounded-lg font-bold text-[11px] flex flex-col items-center gap-0.5 border transition ${
                      mode === 'leaves'
                        ? 'bg-emerald-800 text-amber-200 border-emerald-700'
                        : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                    }`}
                  >
                    <span>🌿</span>
                    <span>Folhas</span>
                  </button>

                  <button
                    onClick={() => setMode('sparkles')}
                    className={`p-1.5 rounded-lg font-bold text-[11px] flex flex-col items-center gap-0.5 border transition ${
                      mode === 'sparkles'
                        ? 'bg-emerald-800 text-amber-200 border-emerald-700'
                        : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                    }`}
                  >
                    <span>✨</span>
                    <span>Brilho</span>
                  </button>
                </div>
              </div>

              {/* Toggle Interactivity */}
              <button
                onClick={() => setIsInteractive(!isInteractive)}
                className={`w-full py-1.5 px-2 rounded-lg font-bold text-[11px] flex items-center justify-center gap-2 border transition ${
                  isInteractive
                    ? 'bg-amber-100 text-emerald-950 border-amber-300'
                    : 'bg-stone-200 text-stone-600 border-stone-300'
                }`}
              >
                {isInteractive ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-emerald-800" /> Interatividade Ativa
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5 text-stone-500" /> Efeitos Suaves
                  </>
                )}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowControls(true)}
              className="flex items-center gap-2 bg-white/90 backdrop-blur-md hover:bg-white text-emerald-950 font-bold text-xs px-3.5 py-2 rounded-full shadow-lg border border-emerald-800/20 transition hover:scale-105 active:scale-95 group"
            >
              <span className="text-base group-hover:rotate-12 transition-transform">🥒</span>
              <span className="hidden sm:inline text-[11px]">Fundo Interativo</span>
              <Layers className="w-3.5 h-3.5 text-emerald-700" />
            </button>
          )}
        </div>
      </div>
    </>
  );
};
