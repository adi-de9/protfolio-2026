'use client';

import { useState, useEffect } from 'react';
import { useSound } from '../../hooks/use-sound-fx';
import { SOCIAL_LINKS } from '../../data/portfolio-data';

interface HeaderProps {
  onCopyEmail: () => void;
}

const NAV_ITEMS = [
  { num: '01', label: 'Overview', href: '#overview' },
  { num: '02', label: 'Selected Projects', href: '#projects' },
  { num: '03', label: 'Work Experience', href: '#experience' },
  { num: '04', label: 'Technical Skills', href: '#skills' },
  { num: '05', label: 'Contact', href: '#contact' },
  { num: '06', label: 'Shinobi Strike', href: '#arcade', desktopOnly: true },
];

export default function Header({ onCopyEmail }: HeaderProps) {
  const { playSound } = useSound();
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCopy = () => {
    playSound('switch');
    setCopied(true);
    onCopyEmail();
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleMenu = () => {
    playSound('switch');
    setMenuOpen((prev) => !prev);
  };

  const handleNavClick = () => {
    playSound('tap');
    setMenuOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      {/* Floating Menu Icon Only (Desktop Only, Aligned to max-w-7xl Grid) */}
      <div className="hidden md:block fixed top-6 inset-x-0 z-40 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-end">
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`pointer-events-auto btn-awwwards w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 active:scale-95 ${
              menuOpen
                ? 'bg-vermilion text-white border border-vermilion'
                : 'bg-obsidian/85 backdrop-blur-md hairline-box-strong text-alabaster hover:bg-vermilion hover:text-white hover:border-vermilion'
            }`}
          >
            {/* Morphing 2-line Hamburger -> X Icon */}
            <span className="relative w-4 h-3 flex flex-col justify-between items-center" aria-hidden="true">
              <span
                className={`block h-[1.75px] w-4 rounded-full bg-current transition-all duration-300 ease-out origin-center ${
                  menuOpen ? 'translate-y-[5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1.75px] w-4 rounded-full bg-current transition-all duration-300 ease-out origin-center ${
                  menuOpen ? '-translate-y-[5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Animated Full-Screen Menu Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-30 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-obsidian/95 backdrop-blur-xl"
        />

        {/* Menu Content */}
        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-8 pt-24 pb-10 flex flex-col justify-between overflow-y-auto">
          <div>
            <p
              className={`font-mono text-xs text-vermilion uppercase tracking-widest mb-6 transition-all duration-500 ${
                menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              Navigation
            </p>

            <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  style={{
                    transitionDelay: menuOpen ? `${70 + idx * 45}ms` : '0ms',
                  }}
                  className={`group py-4 sm:py-5 flex items-center justify-between transition-all duration-500 ease-out ${
                    item.desktopOnly ? 'hidden md:flex' : 'flex'
                  } ${
                    menuOpen
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 group-hover:translate-x-3 transition-transform duration-300">
                    <span className="font-mono text-xs sm:text-sm text-vermilion">
                      {item.num}
                    </span>
                    <span className="font-sans font-extrabold text-2xl sm:text-4xl md:text-5xl tracking-tight text-alabaster group-hover:text-vermilion transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <span className="font-mono text-lg sm:text-2xl text-stone group-hover:text-vermilion group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                    ↗
                  </span>
                </a>
              ))}
            </nav>
          </div>

          {/* Bottom Quick Actions */}
          <div
            style={{ transitionDelay: menuOpen ? '320ms' : '0ms' }}
            className={`pt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs transition-all duration-500 ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="px-3.5 py-2 rounded-lg bg-vermilion text-white font-semibold hover:brightness-110 transition"
              >
                Resume (PDF) ↗
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="px-3.5 py-2 rounded-lg bg-charcoal hairline-box text-alabaster hover:border-vermilion transition"
              >
                GitHub ↗
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="px-3.5 py-2 rounded-lg bg-charcoal hairline-box text-alabaster hover:border-vermilion transition"
              >
                LinkedIn ↗
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-lg bg-surface hairline-box text-stone hover:text-alabaster transition"
            >
              {copied ? 'Copied email ✓' : SOCIAL_LINKS.email}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
