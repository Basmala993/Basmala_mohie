'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

import AppImage from '@/components/ui/AppImage';

const TYPING_STRINGS = [
'Cyber Security Student',
'Network Engineer',
'IoT Developer',
'IT Specialist',
'Kali Linux Enthusiast',
'CCNA | CCNP Learner'];


interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

const PARTICLE_COLORS = [
'rgba(0, 255, 255, ',
'rgba(0, 102, 255, ',
'rgba(139, 92, 246, '];


export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const [typedText, setTypedText] = useState('');
  const [currentStringIdx, setCurrentStringIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [matrixCols, setMatrixCols] = useState<{left: string;delay: number;duration: number;chars: string;}[]>([]);

  // Typing animation
  useEffect(() => {
    const current = TYPING_STRINGS[currentStringIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (typedText.length < current.length) {
        timeout = setTimeout(() => setTypedText(current.slice(0, typedText.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (typedText.length > 0) {
        timeout = setTimeout(() => setTypedText(current.slice(0, typedText.length - 1)), 40);
      } else {
        setIsDeleting(false);
        setCurrentStringIdx((prev) => (prev + 1) % TYPING_STRINGS.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentStringIdx]);

  // Matrix columns
  useEffect(() => {
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ!@#$%^&*ABCDEF0123456789';
    const cols = Array.from({ length: 18 }, (_, i) => ({
      left: `${i / 18 * 100}%`,
      delay: i * 0.4,
      duration: 6 + i % 5,
      chars: Array.from({ length: 20 }, () => chars[Math.floor(Math.random() * chars.length)]).join('\n')
    }));
    setMatrixCols(cols);
  }, []);

  // Particle canvas
  const initParticles = useCallback((width: number, height: number) => {
    const count = Math.min(80, Math.floor(width * height / 12000));
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.6 + 0.1,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)]
    }));
  }, []);

  const drawParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = canvas;

    ctx.clearRect(0, 0, width, height);

    const particles = particlesRef.current;

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.15;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 255, 255, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${p.opacity})`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${p.opacity * 0.15})`;
      ctx.fill();

      // Update
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    animFrameRef.current = requestAnimationFrame(drawParticles);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles(canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);
    animFrameRef.current = requestAnimationFrame(drawParticles);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [initParticles, drawParticles]);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-background">
      
      {/* Animated cyber grid background */}
      <div
        className="absolute inset-0 cyber-grid opacity-60"
        style={{ animation: 'gridMove 8s linear infinite' }} />
      

      {/* Atmospheric depth blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 blob-cyan pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 blob-purple pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 blob-blue pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      {/* Matrix rain columns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        {matrixCols.map((col, i) =>
        <div
          key={i}
          className="matrix-col"
          style={{
            left: col.left,
            animationDuration: `${col.duration}s`,
            animationDelay: `${col.delay}s`,
            whiteSpace: 'pre',
            lineHeight: '1.4',
            letterSpacing: '2px'
          }}>
          
            {col.chars}
          </div>
        )}
      </div>

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }} />
      

      {/* Scan line overlay */}
      <div
        className="absolute w-full h-px pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.3), transparent)',
          animation: 'scanMove 6s linear infinite',
          zIndex: 2
        }} />
      

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Text content */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* Status badge */}
            <div
              className="inline-flex items-center gap-3 w-fit px-4 py-2 glass-card rounded-full anim-fade-in-up"
              style={{ animationDelay: '0.1s' }}>
              
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ boxShadow: '0 0 8px rgba(0,255,255,0.8)' }} />
              <span className="font-mono text-xs text-primary tracking-widest uppercase">System Online — Portfolio v2.0</span>
            </div>

            {/* Main headline */}
            <div className="anim-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h1 className="font-sans font-extrabold leading-tight">
                <span className="block text-4xl md:text-5xl lg:text-6xl text-foreground/80 font-mono text-xs tracking-widest uppercase mb-2" style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)' }}>
                  // Identity Protocol
                </span>
                <span className="block text-gradient-cyber" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.75rem)', lineHeight: '1.1' }}>
                  Basmala Mohie
                </span>
                <span className="block text-foreground" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', lineHeight: '1.1' }}>
                  Mohamed
                </span>
              </h1>
            </div>

            {/* Typing animation */}
            <div className="anim-fade-in-up flex items-center gap-3" style={{ animationDelay: '0.35s' }}>
              <span className="w-8 h-px bg-primary opacity-60" />
              <div className="font-mono text-primary" style={{ fontSize: 'clamp(0.85rem, 2vw, 1.1rem)' }}>
                <span>{typedText}</span>
                <span className="typing-cursor" />
              </div>
            </div>

            {/* Short intro */}
            <p
              className="anim-fade-in-up text-foreground/70 leading-relaxed max-w-xl"
              style={{ animationDelay: '0.45s', fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)' }}>
              
              Passionate IT student specialized in{' '}
              <span className="text-primary font-semibold">Cyber Security</span>,{' '}
              <span className="text-accent font-semibold">Networking</span>,{' '}
              <span className="text-secondary font-semibold">IoT</span>, and Smart Systems Development.
            </p>

            {/* CTAs */}
            <div className="anim-fade-in-up flex flex-wrap gap-4" style={{ animationDelay: '0.55s' }}>
              <a
                href="#contact"
                className="btn-cyber relative inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-bold font-mono text-sm tracking-wider rounded-sm transition-all duration-300 hover:scale-105"
                style={{ boxShadow: '0 0 20px rgba(0,255,255,0.4), 0 0 40px rgba(0,255,255,0.1)' }}>
                
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.01 5C0 3.92.92 3 2.08 3h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 10.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                Initialize Contact
              </a>
              <a
                href="#projects"
                className="btn-cyber relative inline-flex items-center gap-2 px-8 py-3 glass-card text-primary font-bold font-mono text-sm tracking-wider rounded-sm transition-all duration-300 hover:scale-105 neon-border-cyan">
                
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
                </svg>
                View Projects
              </a>
            </div>

            {/* Quick stats */}
            <div
              className="anim-fade-in-up grid grid-cols-3 gap-4 mt-2"
              style={{ animationDelay: '0.65s' }}>
              
              {[
              { value: '5+', label: 'Projects', color: 'text-primary' },
              { value: '8+', label: 'Certifications', color: 'text-accent' },
              { value: '2+', label: 'Years Training', color: 'text-secondary' }].
              map((stat) =>
              <div key={stat.label} className="glass-card p-3 rounded-sm text-center corner-tl corner-br relative">
                  <div className={`font-mono font-bold text-2xl ${stat.color}`} style={{ textShadow: '0 0 10px currentColor' }}>
                    {stat.value}
                  </div>
                  <div className="text-foreground/50 font-mono text-xs tracking-wider uppercase mt-1">{stat.label}</div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Profile image + glassmorphism card */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">

            {/* Profile image with rotating glow ring */}
            <div className="relative anim-fade-in-up anim-float" style={{ animationDelay: '0.4s' }}>
              {/* Outer rotating ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #00FFFF, #0066FF, #8B5CF6, #00FFFF)',
                  padding: '3px',
                  animation: 'borderRotate 6s linear infinite',
                  width: 'calc(100% + 6px)',
                  height: 'calc(100% + 6px)',
                  top: '-3px',
                  left: '-3px',
                  borderRadius: '50%'
                }} />
              
              {/* Profile image container */}
              <div
                className="relative w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden anim-profile-glow"
                style={{ zIndex: 1 }}>
                
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1388da228-1769005534600.png"
                  alt="Professional woman in dark attire against dark background with subtle blue lighting, cybersecurity expert portrait"
                  fill
                  className="object-cover"
                  priority />
                
                {/* Cyan tint overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/10" />
              </div>

              {/* Hex decoration rings */}
              <div
                className="absolute -inset-6 rounded-full border border-primary/10 pointer-events-none"
                style={{ animation: 'hexRotate 20s linear infinite' }} />
              
              <div
                className="absolute -inset-12 rounded-full border border-accent/5 pointer-events-none"
                style={{ animation: 'hexRotate 30s linear infinite reverse' }} />
              

              {/* Floating badges */}
              <div
                className="absolute -top-2 -right-4 glass-card px-3 py-1.5 rounded-full flex items-center gap-2 anim-float"
                style={{ animationDelay: '1s' }}>
                
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-xs text-primary">CCNA</span>
              </div>
              <div
                className="absolute -bottom-2 -left-4 glass-card-purple px-3 py-1.5 rounded-full flex items-center gap-2 anim-float-reverse"
                style={{ animationDelay: '0.5s' }}>
                
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-xs text-accent">IoT Dev</span>
              </div>
            </div>

            {/* Glassmorphism info card */}
            <div
              className="relative w-full glass-card-dark rounded-sm p-6 neon-border-cyan anim-fade-in-up overflow-hidden"
              style={{ animationDelay: '0.7s' }}>
              
              {/* Shimmer */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none anim-shimmer" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// System Info</span>
                  <div className="flex-1 h-px bg-primary/10" />
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-primary/40" />
                    <span className="w-2 h-2 rounded-full bg-accent/40" />
                    <span className="w-2 h-2 rounded-full bg-secondary/40" />
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                  { label: 'University', value: 'New Assiut Technological University', icon: '🎓' },
                  { label: 'Faculty', value: 'Industry & Energy', icon: '⚡' },
                  { label: 'Dept', value: 'Information Technology', icon: '💻' },
                  { label: 'Status', value: 'Active Learner', icon: '🟢' }].
                  map((item) =>
                  <div key={item.label} className="flex items-center gap-3">
                      <span className="text-sm">{item.icon}</span>
                      <span className="font-mono text-xs text-foreground/40 w-20 shrink-0">{item.label}:</span>
                      <span className="font-mono text-xs text-foreground/80 truncate">{item.value}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-primary/10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-foreground/40">Specialization</span>
                    <span className="font-mono text-xs text-primary">Cyber Security</span>
                  </div>
                  <div className="mt-2 progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: '88%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-mono text-xs text-foreground/30 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent" />
      </div>
    </section>);

}