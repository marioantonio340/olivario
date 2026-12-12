import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'solucoes', label: 'Soluções' },
    { id: 'dna', label: 'Sobre Nós' },
    { id: 'planos', label: 'Planos & Demo' },
    { id: 'metodologia', label: 'Como Trabalhamos' },
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-carbon/95 backdrop-blur-md border-mineral'
          : 'bg-carbon/70 backdrop-blur-sm border-mineral/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3.5">
          {/* Official Brand Logo v2.0 */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center focus:outline-none"
            aria-label="Olivario Software Home"
          >
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-mineral">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="hover:text-ice transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action CTA */}
          <div className="hidden md:flex items-center">
            <button
              onClick={onOpenContact}
              className="px-4 py-2 rounded-md bg-ice hover:bg-white text-carbon font-semibold text-sm transition-colors inline-flex items-center gap-1.5"
            >
              Agendar Diagnóstico
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-mineral hover:text-ice p-2 rounded-md border border-mineral focus:outline-none"
              aria-label="Menu"
            >
              {isOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-surface border-t border-mineral px-4 pt-3 pb-5 space-y-1.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left px-3 py-2.5 rounded-md text-slate-mineral hover:bg-surface-deep hover:text-ice font-medium text-sm transition-colors"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-mineral">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenContact();
              }}
              className="w-full px-4 py-2.5 rounded-md bg-petrol hover:bg-petrol-hover text-[#081312] font-semibold text-sm text-center inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              Agendar Diagnóstico
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
