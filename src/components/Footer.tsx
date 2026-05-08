import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="relative border-t bg-background" style={{ borderColor: 'rgba(0,255,255,0.1)' }}>
      <div className="absolute inset-0 cyber-grid-sm opacity-20 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Logo + tagline */}
          <div className="flex flex-col items-center sm:items-start gap-2">
            <div className="flex items-center gap-2">
              <AppLogo
                size={28}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="cursor-pointer"
              />
              <span className="font-mono font-bold text-primary text-sm tracking-wider"
                style={{ textShadow: '0 0 10px rgba(0,255,255,0.5)' }}>
                BasmalaMohie
              </span>
            </div>
            <p className="font-mono text-xs text-foreground/30 text-center sm:text-left">
              Designed for Basmala Mohie Mohamed — Cyber Security &amp; Networking Portfolio
            </p>
          </div>

          {/* Links + copyright */}
          <div className="flex flex-col items-center sm:items-end gap-3">
            <div className="flex items-center gap-6">
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/basmala-mohie-mohammed' },
                { label: 'GitHub', href: 'https://github.com' },
                { label: 'Contact', href: '#contact' },
              ]?.map((link) => (
                <a
                  key={link?.label}
                  href={link?.href}
                  target={link?.href?.startsWith('http') ? '_blank' : undefined}
                  rel={link?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="font-mono text-sm text-foreground/40 hover:text-primary transition-colors duration-300 uppercase tracking-wider"
                >
                  {link?.label}
                </a>
              ))}
            </div>
            <p className="font-mono text-xs text-foreground/20">
              © 2026 Basmala Mohie Mohamed · Privacy · Terms
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}