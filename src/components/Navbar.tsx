'use client';

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Sun, Moon, Palette } from 'lucide-react';
import { NAV_LINKS, CALL_URL, WHATSAPP_URL } from '@/lib/constants';
import { useTheme } from './ThemeProvider';
import StylePanel from './StylePanel';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [stylePanelOpen, setStylePanelOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const pathname = location.pathname;

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/90 backdrop-blur-md border-b border-border shadow-lg shadow-black/20 dark:shadow-black/40'
            : 'bg-background/80 backdrop-blur-md'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-xl">
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden ring-2 ring-accent/30 group-hover:ring-accent transition-all duration-300">
              <img
                src="/images/logo.jpg"
                alt="BT Designer Logo"
                className="w-full h-full object-cover"
                width={48}
                height={48}
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-accent font-bold text-sm md:text-base leading-tight tracking-wide">BT Designer</p>
              <p className="text-muted text-xs leading-tight">Bablu Tailor · Maihar</p>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    to={href}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full flex flex-col items-center focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                      active ? 'text-accent-text font-semibold' : 'text-muted hover:text-color'
                    }`}
                    style={active ? { backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-text)' } : undefined}
                    onMouseEnter={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = 'var(--nav-hover-bg)';
                        e.currentTarget.style.color = 'var(--nav-hover-text)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '';
                      }
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full border border-accent/30"
                        style={{ backgroundColor: 'var(--nav-active-bg)' }}
                        transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                    {active && (
                      <span className="absolute bottom-0 w-8 h-[2px] bg-accent rounded-full z-10" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA buttons, theme toggle, and style panel button */}
          <div className="hidden md:flex items-center gap-2">
            {/* Style Panel button */}
            <button
              onClick={() => setStylePanelOpen(true)}
              aria-label="Open style options"
              type="button"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border text-accent hover:bg-raised transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <Palette className="w-5 h-5" />
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              type="button"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border text-accent hover:bg-raised transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <a
              href={WHATSAPP_URL('Hi! I want to enquire about your tailoring services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-green-600 hover:bg-green-500 text-white text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-green-500/30 flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
              WhatsApp
            </a>
            <a
              href={CALL_URL}
              className="px-4 py-2 rounded-full text-accent font-bold text-sm transition-all duration-200 hover:shadow-lg flex items-center gap-1.5 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile hamburger & Style panel toggle */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={() => setStylePanelOpen(true)}
              aria-label="Open style options"
              type="button"
              className="p-2 rounded-lg text-accent hover:bg-raised transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <Palette className="w-5 h-5" />
            </button>
            <button
              id="nav-hamburger"
              className="p-2 rounded-lg text-color hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              onClick={() => setOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-border shadow-xl"
            >
              <ul className="px-4 py-4 space-y-1">
                {NAV_LINKS.map(({ href, label }) => {
                  const active = pathname === href;
                  return (
                    <li key={href}>
                      <Link
                        to={href}
                        className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors relative ${
                          active
                            ? 'text-accent font-semibold'
                            : 'text-muted hover:bg-raised hover:text-accent'
                        }`}
                        style={active ? { backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-text)' } : undefined}
                      >
                        {label}
                        {active && (
                          <span className="absolute left-4 bottom-1 w-12 h-[2px] bg-accent rounded-full" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="px-4 pb-4 flex flex-col gap-3">
                <div className="flex gap-2">
                  {/* Mobile theme toggle */}
                  <button
                    onClick={toggleTheme}
                    aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                    type="button"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-surface border border-border text-accent font-bold text-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                  </button>
                  <a
                    href={CALL_URL}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-accent font-bold text-sm bg-surface border border-border whitespace-nowrap focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" /> Call Now
                  </a>
                </div>
                <a
                  href={WHATSAPP_URL('Hi! I want to enquire about your tailoring services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-600 text-white font-bold text-sm shadow-md"
                >
                  WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Style Panel */}
      <StylePanel isOpen={stylePanelOpen} onClose={() => setStylePanelOpen(false)} />
    </>
  );
}
