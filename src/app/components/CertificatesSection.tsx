'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Certificate {
  org: string;
  icon: string;
  color: string;
  description: string;
}

const CERTIFICATES: Certificate[] = [
  { org: 'Cisco', icon: '🔵', color: '#00AEEF', description: 'CCNA / Networking Fundamentals' },
  { org: 'Google', icon: '🔴', color: '#EA4335', description: 'IT Support & Cybersecurity' },
  { org: 'Microsoft', icon: '🟦', color: '#0078D4', description: 'Azure & Windows Server' },
  { org: 'IBM', icon: '🔷', color: '#006699', description: 'Cybersecurity Analyst' },
  { org: 'HP', icon: '🔹', color: '#0096D6', description: 'Hardware & Infrastructure' },
  { org: 'Vodafone', icon: '🔴', color: '#E60000', description: 'Telecom & Networks' },
  { org: 'Telecom Egypt', icon: '🟣', color: '#6B21A8', description: 'Network Infrastructure' },
  { org: 'LinkedIn Learning', icon: '🔵', color: '#0A66C2', description: 'Professional Development' },
];

export default function CertificatesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el) => {
              el.classList.add('animate');
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certificates" ref={sectionRef} className="relative section-padding bg-background overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-20" />
      <div className="absolute top-1/2 right-0 w-96 h-96 blob-blue pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="mb-16 animate-on-scroll anim-fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// Section 04</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
          </div>
          <h2 className="font-sans font-bold text-gradient-cyber" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Certifications & Training
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left: Certificate cards (2 cols) */}
          <div className="lg:col-span-2">
            {/* Certificate grid
              AUDIT: 8 cards in 4 cols
              Row 1: [Cisco] [Google] [Microsoft] [IBM]
              Row 2: [HP] [Vodafone] [TelecomEgypt] [LinkedIn]
              Placed 8/8 ✓
            */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {CERTIFICATES.map((cert, i) => (
                <div
                  key={cert.org}
                  className="animate-on-scroll anim-fade-in-up group relative glass-card rounded-sm p-4 text-center cursor-default transition-all duration-300"
                  style={{
                    animationDelay: `${i * 0.08}s`,
                    border: activeCard === i ? `1px solid ${cert.color}60` : '1px solid rgba(0,255,255,0.1)',
                    boxShadow: activeCard === i ? `0 0 20px ${cert.color}20` : 'none',
                  }}
                  onMouseEnter={() => setActiveCard(i)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  <div className="text-3xl mb-2">{cert.icon}</div>
                  <div
                    className="font-mono font-bold text-sm"
                    style={{ color: cert.color }}
                  >
                    {cert.org}
                  </div>
                  <div className="text-foreground/50 text-xs mt-1 leading-tight">{cert.description}</div>
                  {activeCard === i && (
                    <div
                      className="absolute inset-0 rounded-sm pointer-events-none"
                      style={{ background: `radial-gradient(circle at 50% 50%, ${cert.color}08, transparent)` }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Training highlight */}
            <div className="animate-on-scroll anim-fade-in-up glass-card-dark rounded-sm p-6 neon-border-cyan relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent" />
              <div className="pl-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🎯</span>
                  <h3 className="font-mono font-semibold text-primary text-sm uppercase tracking-wider">
                    Advanced Trainings
                  </h3>
                </div>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Attended numerous advanced cybersecurity and networking trainings covering
                  penetration testing, network forensics, ethical hacking, Cisco lab simulations,
                  and enterprise infrastructure design workshops.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Trainer card (1 col) */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="animate-on-scroll anim-fade-in-up glass-card-purple rounded-sm p-8 relative overflow-hidden h-full flex flex-col justify-between">
              <div className="absolute -top-12 -right-12 w-48 h-48 blob-purple pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-sm glass-card-purple flex items-center justify-center text-2xl neon-border-purple">
                    🎓
                  </div>
                  <div>
                    <h3 className="font-mono font-bold text-accent text-sm uppercase tracking-wider">
                      Trainer Role
                    </h3>
                    <span className="font-mono text-xs text-foreground/40">Active Position</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="glass-card p-4 rounded-sm">
                    <div className="font-mono text-xs text-foreground/40 uppercase tracking-wider mb-1">Location</div>
                    <div className="text-accent font-bold font-mono">Samalut Center</div>
                  </div>

                  <div className="glass-card p-4 rounded-sm">
                    <div className="font-mono text-xs text-foreground/40 uppercase tracking-wider mb-2">Teaching</div>
                    <div className="flex flex-wrap gap-2">
                      {['Cyber Security', 'Programming'].map((subject) => (
                        <span
                          key={subject}
                          className="font-mono text-xs px-3 py-1 rounded-sm text-accent"
                          style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card p-4 rounded-sm">
                    <div className="font-mono text-xs text-foreground/40 uppercase tracking-wider mb-1">Status</div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span className="font-mono text-xs text-primary">Currently Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}