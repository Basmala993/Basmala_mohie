'use client';

import React, { useEffect, useRef } from 'react';

const PASSIONS = [
  { icon: '🛡️', label: 'Cyber Security', color: 'primary' },
  { icon: '🌐', label: 'Networking', color: 'secondary' },
  { icon: '🤖', label: 'Smart Systems', color: 'accent' },
  { icon: '🧠', label: 'Artificial Intelligence', color: 'primary' },
  { icon: '🔧', label: 'Problem Solving', color: 'secondary' },
  { icon: '🏗️', label: 'Infrastructure Design', color: 'accent' },
  { icon: '💡', label: 'Hardware & IoT', color: 'primary' },
];

const PRACTICAL_SKILLS = [
  'Cisco Labs', 'Hardware', 'Linux Systems', 'Windows Server',
  'Kali Linux', 'Network Infrastructure', 'Cybersecurity Labs',
  'Team Leadership', 'Technical Training',
];

export default function AboutSection() {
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
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );

    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative section-padding bg-background overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 blob-purple pointer-events-none opacity-50" />
      <div className="absolute bottom-0 left-0 w-80 h-80 blob-blue pointer-events-none opacity-40" />
      <div className="absolute inset-0 hex-pattern opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* Section header */}
        <div className="mb-16 animate-on-scroll anim-fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// Section 01</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
          </div>
          <h2 className="font-sans font-bold text-gradient-cyber" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Left: Bio + education (3 cols) */}
          <div className="lg:col-span-3 space-y-8">

            {/* Bio */}
            <div className="animate-on-scroll anim-fade-in-up glass-card rounded-sm p-8 relative overflow-hidden corner-tl corner-br">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-accent to-secondary" />
              <p className="text-foreground/80 leading-relaxed pl-4" style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)' }}>
                I&apos;m{' '}
                <span className="text-primary font-semibold">Basmala Mohie Mohamed</span>, an IT student
                at{' '}
                <span className="text-accent font-semibold">New Assiut Technological University</span>,
                Faculty of Industry and Energy, specializing in Information Technology.
              </p>
              <p className="text-foreground/70 leading-relaxed pl-4 mt-4" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1rem)' }}>
                My journey began at{' '}
                <span className="text-secondary font-semibold">WE Applied Technology School</span>, where
                I graduated and developed a strong foundation in practical networking and cybersecurity
                concepts. I&apos;ve since expanded into IoT development, smart systems, and AI-driven
                infrastructure design.
              </p>
            </div>

            {/* Education timeline */}
            <div className="animate-on-scroll anim-fade-in-up">
              <h3 className="font-mono text-xs text-primary/60 uppercase tracking-widest mb-6">
                // Education Path
              </h3>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 timeline-line" />
                <div className="space-y-6 pl-12">
                  {[
                    {
                      year: '2024 – Present',
                      title: 'New Assiut Technological University',
                      detail: 'Faculty of Industry & Energy — IT Department',
                      color: 'primary',
                    },
                    {
                      year: 'Graduated',
                      title: 'WE Applied Technology School',
                      detail: 'Applied Technology Program — Networking & IT',
                      color: 'accent',
                    },
                  ]?.map((edu, i) => (
                    <div key={i} className="relative">
                      <div
                        className="absolute -left-8 top-1.5 w-3 h-3 rounded-full border-2"
                        style={{
                          borderColor: edu?.color === 'primary' ? 'var(--primary)' : 'var(--accent)',
                          backgroundColor: edu?.color === 'primary' ? 'rgba(0,255,255,0.2)' : 'rgba(139,92,246,0.2)',
                          boxShadow: edu?.color === 'primary' ? '0 0 8px rgba(0,255,255,0.5)' : '0 0 8px rgba(139,92,246,0.5)',
                        }}
                      />
                      <div className="glass-card p-4 rounded-sm">
                        <span className="font-mono text-xs text-foreground/40 uppercase tracking-wider">
                          {edu?.year}
                        </span>
                        <h4
                          className="font-bold mt-1"
                          style={{
                            color: edu?.color === 'primary' ? 'var(--primary)' : 'var(--accent)',
                            fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
                          }}
                        >
                          {edu?.title}
                        </h4>
                        <p className="text-foreground/60 text-sm mt-1">{edu?.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Practical experience tags */}
            <div className="animate-on-scroll anim-fade-in-up">
              <h3 className="font-mono text-xs text-primary/60 uppercase tracking-widest mb-4">
                // Practical Experience
              </h3>
              <div className="flex flex-wrap gap-2">
                {PRACTICAL_SKILLS?.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 glass-card rounded-sm text-foreground/70 hover:text-primary transition-colors duration-300 cursor-default border border-primary/10 hover:border-primary/40"
                    style={{ transition: 'all 0.3s ease' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Passions grid (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="animate-on-scroll anim-fade-in-up">
              <h3 className="font-mono text-xs text-primary/60 uppercase tracking-widest mb-6">
                // Passion Areas
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {PASSIONS?.map((passion, i) => (
                  <div
                    key={passion?.label}
                    className="group flex items-center gap-4 glass-card p-4 rounded-sm transition-all duration-300 cursor-default"
                    style={{
                      animationDelay: `${i * 0.08}s`,
                      borderColor: passion?.color === 'primary' ?'rgba(0,255,255,0.15)'
                        : passion?.color === 'accent' ?'rgba(139,92,246,0.15)' :'rgba(0,102,255,0.15)',
                    }}
                    onMouseEnter={(e) => {
                      const el = e?.currentTarget;
                      el.style.borderColor = passion?.color === 'primary' ?'rgba(0,255,255,0.5)'
                        : passion?.color === 'accent' ?'rgba(139,92,246,0.5)' :'rgba(0,102,255,0.5)';
                      el.style.boxShadow = passion?.color === 'primary' ?'0 0 20px rgba(0,255,255,0.1)'
                        : passion?.color === 'accent' ?'0 0 20px rgba(139,92,246,0.1)' :'0 0 20px rgba(0,102,255,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e?.currentTarget;
                      el.style.borderColor = passion?.color === 'primary' ?'rgba(0,255,255,0.15)'
                        : passion?.color === 'accent' ?'rgba(139,92,246,0.15)' :'rgba(0,102,255,0.15)';
                      el.style.boxShadow = 'none';
                    }}
                  >
                    <span className="text-2xl shrink-0">{passion?.icon}</span>
                    <span
                      className="font-mono text-sm font-medium"
                      style={{
                        color: passion?.color === 'primary' ?'var(--primary)'
                          : passion?.color === 'accent' ?'var(--accent)' :'var(--secondary)',
                      }}
                    >
                      {passion?.label}
                    </span>
                    <div className="ml-auto w-1 h-4 rounded-full opacity-60"
                      style={{
                        background: passion?.color === 'primary' ?'var(--primary)'
                          : passion?.color === 'accent' ?'var(--accent)' :'var(--secondary)',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Trainer card */}
            <div className="animate-on-scroll anim-fade-in-up glass-card-purple rounded-sm p-6 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 blob-purple pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🎓</span>
                  <span className="font-mono text-xs text-accent uppercase tracking-wider">Trainer Role</span>
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed">
                  Active trainer at{' '}
                  <span className="text-accent font-semibold">Samalut Center</span>, teaching
                  Cyber Security and Programming to students.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}