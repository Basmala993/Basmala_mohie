'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    if (!menuOpen) return;
    const handleScroll = () => setMenuOpen(false);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 transition-all duration-500"
        style={{ animationDelay: '0.5s' }}
      >
        <nav
          className="w-full max-w-5xl flex items-center justify-between px-4 py-2.5 rounded-sm transition-all duration-500"
          style={{
            background: scrolled ? 'rgba(0,5,16,0.9)' : 'rgba(0,5,16,0.6)',
            backdropFilter: 'blur(20px)',
            border: scrolled ? '1px solid rgba(0,255,255,0.2)' : '1px solid rgba(0,255,255,0.1)',
            boxShadow: scrolled ? '0 0 30px rgba(0,255,255,0.05)' : 'none',
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <AppLogo
              size={28}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="cursor-pointer"
            />
            <span className="font-mono font-bold text-primary text-sm tracking-wider hidden sm:block"
              style={{ textShadow: '0 0 10px rgba(0,255,255,0.5)' }}>
              BasmalaMohie
            </span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                className="font-mono text-xs text-foreground/50 hover:text-primary px-4 py-2 uppercase tracking-widest transition-colors duration-300"
              >
                {link?.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex btn-cyber items-center gap-2 px-4 py-2 font-mono text-xs text-primary uppercase tracking-wider rounded-sm transition-all duration-300 hover:scale-105"
              style={{
                border: '1px solid rgba(0,255,255,0.3)',
                background: 'rgba(0,255,255,0.05)',
              }}
            >
              Hire Me
            </a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center text-primary"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>
      {/* Mobile overlay menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: 'rgba(0,5,16,0.95)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {NAV_LINKS?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                className="font-mono text-2xl text-foreground/70 hover:text-primary transition-colors uppercase tracking-widest"
                onClick={() => setMenuOpen(false)}
              >
                {link?.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 btn-cyber px-8 py-3 font-mono text-sm text-primary uppercase tracking-wider rounded-sm"
              style={{ border: '1px solid rgba(0,255,255,0.3)', background: 'rgba(0,255,255,0.05)' }}
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </>
  );
}