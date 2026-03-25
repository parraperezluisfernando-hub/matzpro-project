'use client';
import { useState, useEffect } from 'react';
import Logo from './Logo';

const navLinks = [
  { label: 'Propiedades', href: '#propiedades' },
  { label: 'Pantalla LED', href: '#pantalla-led' },
  { label: 'Tecnología', href: '#tecnologia' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-matz-bg/90 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-matz-gray-light text-sm font-medium hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/524613534260"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-matz-copper to-matz-copper-light text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-matz-copper/25 hover:-translate-y-0.5 hover:shadow-matz-copper/35 transition-all"
          >
            Contactar
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-matz-bg/95 backdrop-blur-xl border-t border-white/[0.06] px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-matz-gray-light hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/524613534260"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 bg-gradient-to-r from-matz-copper to-matz-copper-light text-white px-5 py-3 rounded-lg text-center font-semibold"
          >
            💬 Contactar por WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}
