'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const CONTACT_METHODS = [
  {
    label: 'WhatsApp',
    value: '+20 101 3477 8108',
    href: 'https://wa.me/20101477810',
    icon: 'PhoneIcon',
    color: 'primary',
    hex: '#00FFFF',
    description: 'Direct messaging available',
  },
  {
    label: 'LinkedIn',
    value: 'basmala-mohie-mohammed',
    href: 'https://www.linkedin.com/in/basmala-mohie-mohammed',
    icon: 'GlobeAltIcon',
    color: 'secondary',
    hex: '#0066FF',
    description: 'Professional network profile',
  },
  {
    label: 'Email',
    value: 'basmalamohie@email.com',
    href: 'mailto:basmalamohie@email.com',
    icon: 'EnvelopeIcon',
    color: 'accent',
    hex: '#8B5CF6',
    description: 'Professional inquiries',
  },
  {
    label: 'GitHub',
    value: '@basmalamohie',
    href: 'https://github.com',
    icon: 'CodeBracketIcon',
    color: 'primary',
    hex: '#00FFFF',
    description: 'Open source projects',
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredMethod, setHoveredMethod] = useState<number | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative section-padding bg-background overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-40" />
      <div className="absolute top-0 left-0 w-full h-full blob-cyan pointer-events-none opacity-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 blob-purple pointer-events-none opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="mb-16 animate-on-scroll anim-fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// Section 06</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
          </div>
          <h2 className="font-sans font-bold text-gradient-cyber" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Initialize Contact
          </h2>
          <p className="text-foreground/50 font-mono text-sm mt-3">
            Open to opportunities, collaborations, and technical discussions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Left: Contact methods (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="animate-on-scroll anim-fade-in-up">
              <h3 className="font-mono text-xs text-foreground/40 uppercase tracking-widest mb-4">
                // Connection Protocols
              </h3>
              {CONTACT_METHODS.map((method, i) => (
                <a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 glass-card rounded-sm p-4 mb-3 transition-all duration-300 cursor-pointer block"
                  style={{
                    border: hoveredMethod === i ? `1px solid ${method.hex}50` : '1px solid rgba(0,255,255,0.1)',
                    boxShadow: hoveredMethod === i ? `0 0 20px ${method.hex}15` : 'none',
                    transform: hoveredMethod === i ? 'translateX(4px)' : 'translateX(0)',
                    animationDelay: `${i * 0.1}s`,
                  }}
                  onMouseEnter={() => setHoveredMethod(i)}
                  onMouseLeave={() => setHoveredMethod(null)}
                >
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0 transition-all duration-300"
                    style={{
                      background: hoveredMethod === i ? `${method.hex}20` : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${method.hex}30`,
                    }}
                  >
                    <Icon
                      name={method.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      className=""
                      style={{ color: method.hex }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-xs text-foreground/40 uppercase tracking-wider">{method.label}</div>
                    <div className="font-mono text-sm truncate" style={{ color: method.hex }}>{method.value}</div>
                    <div className="font-mono text-xs text-foreground/30 mt-0.5">{method.description}</div>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: method.hex, opacity: hoveredMethod === i ? 1 : 0.3 }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>

            {/* Status indicator */}
            <div className="animate-on-scroll anim-fade-in-up glass-card rounded-sm p-4 flex items-center gap-4">
              <div className="relative">
                <span className="w-3 h-3 rounded-full bg-primary block animate-pulse" />
                <span
                  className="absolute inset-0 rounded-full bg-primary/30 animate-ping"
                />
              </div>
              <div>
                <div className="font-mono text-xs text-primary uppercase tracking-wider">Available for Opportunities</div>
                <div className="font-mono text-xs text-foreground/40 mt-0.5">Cybersecurity & Networking roles</div>
              </div>
            </div>
          </div>

          {/* Right: Contact form (3 cols) */}
          <div className="lg:col-span-3 animate-on-scroll anim-fade-in-up">
            <div className="glass-card-dark rounded-sm p-8 neon-border-cyan relative overflow-hidden">
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/60" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/60" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// Send Message</span>
                  <div className="flex-1 h-px bg-primary/10" />
                  {submitted && (
                    <span className="font-mono text-xs text-primary animate-pulse">✓ Transmitted</span>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="group relative">
                    <label className="font-mono text-xs text-foreground/40 uppercase tracking-widest block mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                      className="w-full bg-transparent border-b border-primary/20 py-3 text-foreground font-mono text-sm outline-none transition-colors focus:border-primary/60 placeholder:text-foreground/20"
                      placeholder="Your name"
                      style={{ caretColor: 'var(--primary)' }}
                    />
                  </div>

                  <div className="group relative">
                    <label className="font-mono text-xs text-foreground/40 uppercase tracking-widest block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                      className="w-full bg-transparent border-b border-primary/20 py-3 text-foreground font-mono text-sm outline-none transition-colors focus:border-primary/60 placeholder:text-foreground/20"
                      placeholder="your@email.com"
                      style={{ caretColor: 'var(--primary)' }}
                    />
                  </div>

                  <div className="group relative">
                    <label className="font-mono text-xs text-foreground/40 uppercase tracking-widest block mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                      className="w-full bg-transparent border-b border-primary/20 py-3 text-foreground font-mono text-sm outline-none transition-colors focus:border-primary/60 placeholder:text-foreground/20 resize-none"
                      placeholder="Your message..."
                      style={{ caretColor: 'var(--primary)' }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-cyber group relative w-full flex items-center justify-center gap-3 py-4 bg-primary/10 text-primary font-mono font-bold text-sm tracking-wider rounded-sm transition-all duration-300 hover:bg-primary/20"
                    style={{
                      border: '1px solid rgba(0,255,255,0.3)',
                      boxShadow: '0 0 20px rgba(0,255,255,0.1)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(0,255,255,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(0,255,255,0.1)';
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    {submitted ? 'Message Transmitted ✓' : 'Transmit Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}