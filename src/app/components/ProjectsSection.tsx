'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  icon: string;
  image: string;
  imageAlt: string;
  color: 'primary' | 'accent' | 'secondary';
  status: string;
  colSpan?: number;
  rowSpan?: number;
}

const PROJECTS: Project[] = [
{
  id: 1,
  name: 'QRyu',
  description: 'A smart QR code system containing student information used in WE Applied Technology School and attached to school bags to solve student identification problems efficiently.',
  technologies: ['QR Technology', 'Database', 'Web Dev', 'IoT'],
  icon: '📱',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1add60d64-1766947619369.png",
  imageAlt: 'Dark digital interface with QR code scanning visualization, deep blue lighting, futuristic tech environment',
  color: 'primary',
  status: 'Completed',
  colSpan: 2
},
{
  id: 2,
  name: 'Cyber Security Website',
  description: 'A complete modern website about cybersecurity awareness, attacks, protection methods, and security concepts.',
  technologies: ['HTML/CSS', 'JavaScript', 'UI/UX', 'Security'],
  icon: '🔐',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_18f52cf8c-1772083643336.png",
  imageAlt: 'Dark server room with blue neon lighting and network equipment, cybersecurity infrastructure, deep shadows',
  color: 'accent',
  status: 'Completed'
},
{
  id: 3,
  name: 'Smart Alert System',
  description: 'An IoT motion detection system using Arduino and Blynk that sends instant notifications to a mobile phone when movement is detected.',
  technologies: ['Arduino', 'Blynk', 'IoT', 'C++'],
  icon: '🚨',
  image: "https://images.unsplash.com/photo-1613400925541-8dd93bda6b91",
  imageAlt: 'Electronic circuit board with glowing components in dark environment, Arduino microcontroller, atmospheric dim lighting',
  color: 'secondary',
  status: 'Deployed'
},
{
  id: 4,
  name: 'Network Infrastructure',
  description: 'A complete network infrastructure project for WE Applied Technology School including full network planning, design, and implementation.',
  technologies: ['Cisco', 'GNS3', 'VLAN', 'Routing'],
  icon: '🏗️',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_151a1155e-1772142294976.png",
  imageAlt: 'Network cables and switches in dark server room with blue indicator lights, deep shadows, professional IT infrastructure',
  color: 'primary',
  status: 'Completed',
  colSpan: 2
},
{
  id: 5,
  name: 'Remote LED Control',
  description: 'A university graduation project for remotely controlling LEDs using Python and Arduino serial communication over a network connection.',
  technologies: ['Python', 'Arduino', 'Serial Comm', 'Networking'],
  icon: '💡',
  image: "https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0",
  imageAlt: 'Person working with laptop in dark room with glowing LED lights, atmospheric blue and purple ambient lighting',
  color: 'accent',
  status: 'Completed'
}];


const COLOR_MAP = {
  primary: { hex: '#00FFFF', border: 'rgba(0,255,255,0.2)', glow: 'rgba(0,255,255,0.15)', badge: 'bg-primary/10 text-primary border-primary/20' },
  accent: { hex: '#8B5CF6', border: 'rgba(139,92,246,0.2)', glow: 'rgba(139,92,246,0.15)', badge: 'bg-accent/10 text-accent border-accent/20' },
  secondary: { hex: '#0066FF', border: 'rgba(0,102,255,0.2)', glow: 'rgba(0,102,255,0.15)', badge: 'bg-secondary/10 text-secondary border-secondary/20' }
};

function ProjectCard({ project }: {project: Project;}) {
  const c = COLOR_MAP[project.color];
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-sm transition-all duration-500 cursor-default h-72 flex flex-col justify-end
        ${project.colSpan === 2 ? 'md:col-span-2' : ''}`}
      style={{
        border: `1px solid ${hovered ? c.hex + '50' : c.border}`,
        boxShadow: hovered ? `0 0 30px ${c.glow}, 0 20px 40px rgba(0,0,0,0.4)` : '0 4px 20px rgba(0,0,0,0.3)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      
      {/* Background image */}
      <div className="absolute inset-0">
        <AppImage
          src={project.image}
          alt={project.imageAlt}
          fill
          className="object-cover transition-transform duration-700"
          style={{ transform: hovered ? 'scale(1.08)' : 'scale(1)' }} />
        
        {/* Dark scrim — gradient flows from bottom (where text is) toward top */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,5,16,0.95) 0%, rgba(0,5,16,0.7) 50%, rgba(0,5,16,0.3) 100%)' }} />
        
        {/* Color tint */}
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: `radial-gradient(circle at 50% 50%, ${c.hex}, transparent 70%)` }} />
        
      </div>

      {/* Top: status badge */}
      <div className="absolute top-4 right-4 z-20">
        <span
          className={`font-mono text-xs px-2 py-1 rounded-sm border ${c.badge}`}
          style={{ backdropFilter: 'blur(8px)' }}>
          
          {project.status}
        </span>
      </div>

      {/* Arrow icon */}
      <div
        className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          border: `1px solid ${c.hex}40`,
          background: 'rgba(0,5,16,0.6)',
          backdropFilter: 'blur(8px)',
          opacity: hovered ? 1 : 0.5,
          boxShadow: hovered ? `0 0 12px ${c.glow}` : 'none'
        }}>
        
        <span className="text-lg">{project.icon}</span>
      </div>

      {/* Content */}
      <div className="relative z-10 p-5">
        <h3
          className="font-bold font-sans mb-2"
          style={{ color: c.hex, fontSize: 'clamp(1rem, 2vw, 1.25rem)', textShadow: `0 0 10px ${c.hex}60` }}>
          
          {project.name}
        </h3>
        <p
          className="text-foreground/70 text-sm leading-relaxed mb-3 line-clamp-2"
          style={{ display: hovered ? 'block' : '-webkit-box' }}>
          
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) =>
          <span
            key={tech}
            className="font-mono text-xs px-2 py-0.5 rounded-sm"
            style={{
              background: `${c.hex}15`,
              color: c.hex,
              border: `1px solid ${c.hex}25`
            }}>
            
              {tech}
            </span>
          )}
        </div>
      </div>
    </div>);

}

export default function ProjectsSection() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative section-padding bg-background overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 blob-cyan pointer-events-none opacity-30" />
      <div className="absolute bottom-0 left-0 w-80 h-80 blob-purple pointer-events-none opacity-30" />
      <div className="absolute inset-0 cyber-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="mb-16 animate-on-scroll anim-fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-primary/60 uppercase tracking-widest">// Section 03</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
          </div>
          <h2 className="font-sans font-bold text-gradient-cyber" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Projects
          </h2>
          <p className="text-foreground/50 font-mono text-sm mt-3">
            Real-world implementations across security, networking, and IoT
          </p>
        </div>

        {/* Projects bento grid
            AUDIT:
            5 cards: QRyu(cs-2), CyberWeb, SmartAlert, NetInfra(cs-2), RemoteLED
            Row 1 (3 cols): [QRyu cs-2] [CyberWeb cs-1]
            Row 2 (3 cols): [SmartAlert cs-1] [NetInfra cs-2]
            Row 3 (3 cols): [RemoteLED cs-3 full]
            Placed 5/5 ✓
           */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Row 1 */}
          <div className="md:col-span-2 animate-on-scroll anim-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <ProjectCard project={PROJECTS[0]} />
          </div>
          <div className="md:col-span-1 animate-on-scroll anim-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <ProjectCard project={PROJECTS[1]} />
          </div>
          {/* Row 2 */}
          <div className="md:col-span-1 animate-on-scroll anim-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <ProjectCard project={PROJECTS[2]} />
          </div>
          <div className="md:col-span-2 animate-on-scroll anim-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <ProjectCard project={PROJECTS[3]} />
          </div>
          {/* Row 3 - full width */}
          <div className="md:col-span-3 animate-on-scroll anim-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <ProjectCard project={PROJECTS[4]} />
          </div>
        </div>
      </div>
    </section>);

}