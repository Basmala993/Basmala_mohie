'use client';

import React, { useEffect, useRef } from 'react';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  color: 'primary' | 'accent' | 'secondary';
}

const TIMELINE: TimelineItem[] = [
  {
    year: '2024 – Present',
    title: 'Technical Trainer — Samalut Center',
    description: 'Training students in Cyber Security fundamentals and Programming concepts. Developing curriculum and hands-on lab exercises.',
    tags: ['Cyber Security', 'Programming', 'Teaching'],
    icon: '🎓',
    color: 'accent',
  },
  {
    year: '2023 – 2024',
    title: 'Cisco Lab Experience',
    description: 'Extensive hands-on experience with Cisco routers and switches in structured lab environments, configuring VLANs, routing protocols, and network security policies.',
    tags: ['Cisco', 'CCNA', 'Routing', 'Switching'],
    icon: '📡',
    color: 'primary',
  },
  {
    year: '2023',
    title: 'Network Infrastructure Design',
    description: 'Led the complete network infrastructure design project for WE Applied Technology School, from planning through implementation.',
    tags: ['GNS3', 'Network Design', 'Implementation'],
    icon: '🏗️',
    color: 'secondary',
  },
  {
    year: '2023',
    title: 'IoT & Arduino Development',
    description: 'Developed multiple IoT projects using Arduino, Blynk platform, and Python for hardware-software integration and remote control systems.',
    tags: ['Arduino', 'IoT', 'Python', 'Blynk'],
    icon: '⚙️',
    color: 'primary',
  },
  {
    year: '2022 – 2023',
    title: 'Cybersecurity Labs & Training',
    description: 'Completed advanced cybersecurity training including penetration testing with Kali Linux, network forensics, and ethical hacking methodologies.',
    tags: ['Kali Linux', 'Pen Testing', 'Forensics'],
    icon: '🛡️',
    color: 'accent',
  },
  {
    year: '2022',
    title: 'Technical Workshops & Team Leadership',
    description: 'Participated in and led technical workshops covering hardware assembly, Linux system administration, and Windows Server deployment.',
    tags: ['Leadership', 'Hardware', 'Linux', 'Windows Server'],
    icon: '👥',
    color: 'secondary',
  },
];

const COLOR_MAP = {
  primary: { hex: '#00FFFF', dot: 'bg-primary', glow: '0 0 8px rgba(0,255,255,0.6)', border: 'rgba(0,255,255,0.2)', tag: 'bg-primary/10 text-primary border-primary/20' },
  accent: { hex: '#8B5CF6', dot: 'bg-accent', glow: '0 0 8px rgba(139,92,246,0.6)', border: 'rgba(139,92,246,0.2)', tag: 'bg-accent/10 text-accent border-accent/20' },
  secondary: { hex: '#0066FF', dot: 'bg-secondary', glow: '0 0 8px rgba(0,102,255,0.6)', border: 'rgba(0,102,255,0.2)', tag: 'bg-secondary/10 text-secondary border-secondary/20' },
};

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.05 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative section-padding bg-background overflow-hidden">
      <div className="absolute inset-0 cyber-grid-sm opacity-30" />
      <div className="absolute top-0 left-1/2 w-96 h-96 blob-cyan pointer-events-none opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="mb-16 animate-on-scroll anim-fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// Section 05</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
          </div>
          <h2 className="font-sans font-bold text-gradient-cyber" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Experience Timeline
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-1/2" />

          <div className="space-y-8">
            {TIMELINE.map((item, i) => {
              const c = COLOR_MAP[item.color];
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={i}
                  className={`animate-on-scroll anim-fade-in-up relative flex flex-col md:flex-row gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {/* Content */}
                  <div className={`flex-1 pl-12 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div
                      className="glass-card rounded-sm p-6 relative overflow-hidden transition-all duration-300 group hover:border-opacity-50"
                      style={{ border: `1px solid ${c.border}` }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${c.hex}20`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                      }}
                    >
                      <div className={`flex items-start gap-3 mb-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <span className="text-2xl shrink-0">{item.icon}</span>
                        <div className={isLeft ? 'md:text-right' : ''}>
                          <span className="font-mono text-xs text-foreground/40 uppercase tracking-wider block">{item.year}</span>
                          <h3
                            className="font-bold font-sans mt-1"
                            style={{ color: c.hex, fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)' }}
                          >
                            {item.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-foreground/70 text-sm leading-relaxed mb-4">{item.description}</p>
                      <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : ''}`}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`font-mono text-xs px-2 py-0.5 rounded-sm border ${c.tag}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-4 md:left-1/2 top-6 md:-translate-x-1/2 w-3 h-3 rounded-full border-2 shrink-0"
                    style={{
                      borderColor: c.hex,
                      background: `${c.hex}30`,
                      boxShadow: c.glow,
                    }}
                  />

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}