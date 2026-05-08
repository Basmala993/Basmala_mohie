'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  level: number;
  icon: string;
  color: 'primary' | 'accent' | 'secondary';
  category: string;
  colSpan?: number;
}

const SKILLS: Skill[] = [
  { name: 'Cyber Security', level: 88, icon: '🛡️', color: 'primary', category: 'Security', colSpan: 2 },
  { name: 'Networking', level: 85, icon: '🌐', color: 'secondary', category: 'Network' },
  { name: 'Linux', level: 80, icon: '🐧', color: 'accent', category: 'OS' },
  { name: 'Windows Server', level: 78, icon: '🖥️', color: 'primary', category: 'OS' },
  { name: 'CCNA', level: 82, icon: '📡', color: 'secondary', category: 'Cisco' },
  { name: 'CCNP', level: 65, icon: '🔗', color: 'accent', category: 'Cisco' },
  { name: 'Kali Linux', level: 80, icon: '🔐', color: 'primary', category: 'Security' },
  { name: 'Net. Troubleshooting', level: 85, icon: '🔍', color: 'secondary', category: 'Network', colSpan: 2 },
  { name: 'Python', level: 70, icon: '🐍', color: 'accent', category: 'Dev' },
  { name: 'IoT Platforms', level: 75, icon: '📱', color: 'primary', category: 'IoT' },
  { name: 'GNS3', level: 78, icon: '🗺️', color: 'secondary', category: 'Network' },
  { name: 'Communication', level: 90, icon: '💬', color: 'accent', category: 'Soft' },
  { name: 'Teamwork', level: 92, icon: '🤝', color: 'primary', category: 'Soft' },
  { name: 'Hardware', level: 80, icon: '⚙️', color: 'secondary', category: 'Hardware' },
  { name: 'Net. Infrastructure', level: 83, icon: '🏗️', color: 'accent', category: 'Network', colSpan: 4 },
];

const COLOR_MAP = {
  primary: { text: 'text-primary', border: 'rgba(0,255,255,0.2)', glow: 'rgba(0,255,255,0.15)', hex: '#00FFFF', bgLight: 'rgba(0,255,255,0.05)' },
  accent: { text: 'text-accent', border: 'rgba(139,92,246,0.2)', glow: 'rgba(139,92,246,0.15)', hex: '#8B5CF6', bgLight: 'rgba(139,92,246,0.05)' },
  secondary: { text: 'text-secondary', border: 'rgba(0,102,255,0.2)', glow: 'rgba(0,102,255,0.15)', hex: '#0066FF', bgLight: 'rgba(0,102,255,0.05)' },
};

function SkillCard({ skill, visible }: { skill: Skill; visible: boolean }) {
  const c = COLOR_MAP[skill.color];
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-sm p-5 transition-all duration-500 cursor-default ${skill.colSpan === 2 ? 'md:col-span-2' : skill.colSpan === 4 ? 'col-span-2 md:col-span-4' : ''}`}
      style={{
        background: hovered ? c.bgLight : 'rgba(5,13,31,0.7)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${hovered ? c.hex + '50' : c.border}`,
        boxShadow: hovered ? `0 0 20px ${c.glow}, inset 0 0 20px ${c.glow}` : 'none',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Shimmer on hover */}
      {hovered && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full"
          style={{ animation: 'shimmerCyber 1s ease-out forwards' }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-xl">{skill.icon}</span>
            <div>
              <h3 className={`font-mono font-semibold text-sm ${c.text}`}>{skill.name}</h3>
              <span className="font-mono text-xs text-foreground/30 uppercase tracking-wider">{skill.category}</span>
            </div>
          </div>
          <span className="font-mono text-sm font-bold" style={{ color: c.hex }}>
            {skill.level}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{
              width: visible ? `${skill.level}%` : '0%',
              background: `linear-gradient(90deg, ${c.hex}, ${skill.color === 'primary' ? '#0066FF' : skill.color === 'accent' ? '#0066FF' : '#8B5CF6'})`,
              boxShadow: `0 0 8px ${c.hex}80`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el) => {
              el.classList.add('animate');
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative section-padding bg-background overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full blob-cyan pointer-events-none opacity-20" />
      <div className="absolute inset-0 cyber-grid-sm opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="mb-16 animate-on-scroll anim-fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// Section 02</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
          </div>
          <h2 className="font-sans font-bold text-gradient-cyber" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Technical Skills
          </h2>
          <p className="text-foreground/50 font-mono text-sm mt-3">
            Core competencies across security, networking, and development domains
          </p>
        </div>

        {/* Bento skills grid */}
        {/* BENTO AUDIT:
          15 cards: CyberSec(cs-2), Networking, Linux, WinServer, CCNA, CCNP, KaliLinux, NetTrouble(cs-2), Python, IoT, GNS3, Communication, Teamwork, Hardware, NetInfra(cs-4)
          Row 1 (4 cols): [CyberSec cs-2] [Networking] [Linux]
          Row 2 (4 cols): [WinServer] [CCNA] [CCNP] [KaliLinux]
          Row 3 (4 cols): [NetTrouble cs-2] [Python] [IoT]
          Row 4 (4 cols): [GNS3] [Communication] [Teamwork] [Hardware]
          Row 5 (4 cols): [NetInfra cs-4]
          Placed 15/15 ✓
        */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              className={`animate-on-scroll anim-fade-in-up ${skill.colSpan === 2 ? 'col-span-2' : skill.colSpan === 4 ? 'col-span-2 md:col-span-4' : ''}`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <SkillCard skill={skill} visible={visible} />
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center animate-on-scroll anim-fade-in-up">
          {[
            { label: 'Security', color: 'var(--primary)' },
            { label: 'Network', color: 'var(--secondary)' },
            { label: 'Development', color: 'var(--accent)' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: item.color, boxShadow: `0 0 6px ${item.color}` }} />
              <span className="font-mono text-xs text-foreground/40 uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}