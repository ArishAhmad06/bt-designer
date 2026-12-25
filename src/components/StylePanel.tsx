'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Palette, Sun, Moon, Monitor, RotateCcw, Check } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export const ACCENTS = [
  { name: 'Gold', value: '#C9A227', lightValue: '#8A6A12' },
  { name: 'Rose Gold', value: '#B76E79', lightValue: '#9A4D59' },
  { name: 'Emerald', value: '#2E7D5B', lightValue: '#1F5E42' },
  { name: 'Burgundy', value: '#7A1F2B', lightValue: '#6A1A25' },
  { name: 'Navy', value: '#3B5B92', lightValue: '#2B4577' },
];

interface StylePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StylePanel({ isOpen, onClose }: StylePanelProps) {
  const { theme, setTheme } = useTheme();
  const [currentAccent, setCurrentAccent] = useState('#C9A227');

  useEffect(() => {
    const stored = localStorage.getItem('bt-accent');
    if (stored) {
      setCurrentAccent(stored);
    }
  }, []);

  const handleAccentChange = (accentVal: { value: string; lightValue: string }) => {
    const isDark = document.documentElement.classList.contains('dark');
    const val = isDark ? accentVal.value : accentVal.lightValue;
    setCurrentAccent(accentVal.value);
    localStorage.setItem('bt-accent', accentVal.value);
    document.documentElement.style.setProperty('--color-accent', accentVal.value);
    document.documentElement.style.setProperty('--color-accent-text', accentVal.lightValue);
  };

  const handleReset = () => {
    const defaultVal = '#C9A227';
    const defaultLight = '#8A6A12';
    setCurrentAccent(defaultVal);
    localStorage.setItem('bt-accent', defaultVal);
    document.documentElement.style.setProperty('--color-accent', defaultVal);
    document.documentElement.style.setProperty('--color-accent-text', defaultLight);
    setTheme('light');
    localStorage.setItem('bt-theme', 'light');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="style-panel-title">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Panel / Bottom sheet */}
          <motion.div
            initial={{ x: '100%', y: 0 }}
            animate={{ x: 0, y: 0 }}
            exit={{ x: '100%', y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="absolute inset-y-0 right-0 max-w-full flex pl-10 md:pl-16"
          >
            <div className="w-screen max-w-md bg-surface border-l border-border shadow-2xl flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-accent" />
                  <h2 id="style-panel-title" className="font-display font-bold text-lg text-color">
                    Style Customizer
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close style panel"
                  className="p-2 rounded-full text-muted hover:text-accent hover:bg-raised transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
                {/* Theme Mode Segmented Control */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-muted mb-3 font-semibold">
                    Appearance Mode
                  </label>
                  <div className="grid grid-cols-3 gap-2 p-1.5 bg-raised rounded-xl border border-border">
                    <button
                      onClick={() => setTheme('light')}
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                        theme === 'light'
                          ? 'bg-surface text-accent shadow-sm border border-border'
                          : 'text-muted hover:text-color'
                      }`}
                    >
                      <Sun className="w-4 h-4" /> Light
                    </button>
                    <button
                      onClick={() => setTheme('dark')}
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                        theme === 'dark'
                          ? 'bg-surface text-accent shadow-sm border border-border'
                          : 'text-muted hover:text-color'
                      }`}
                    >
                      <Moon className="w-4 h-4" /> Dark
                    </button>
                    <button
                      onClick={() => {
                        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                        setTheme(prefersDark ? 'dark' : 'light');
                      }}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold text-muted hover:text-color transition-all"
                    >
                      <Monitor className="w-4 h-4" /> System
                    </button>
                  </div>
                </div>

                {/* Accent Color Swatches */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-muted mb-3 font-semibold">
                    Accent Color
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {ACCENTS.map((accent) => {
                      const isSelected = currentAccent === accent.value;
                      return (
                        <button
                          key={accent.name}
                          onClick={() => handleAccentChange(accent)}
                          aria-label={`Select ${accent.name} accent`}
                          className={`relative group flex flex-col items-center gap-2 p-2 rounded-xl border transition-all ${
                            isSelected ? 'border-accent bg-accent/10 shadow-md' : 'border-border bg-raised hover:border-accent/50'
                          }`}
                        >
                          <span
                            className="w-8 h-8 rounded-full shadow-inner flex items-center justify-center"
                            style={{ backgroundColor: accent.value }}
                          >
                            {isSelected && <Check className="w-4 h-4 text-white" />}
                          </span>
                          <span className="text-[10px] font-medium text-muted truncate max-w-full">
                            {accent.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Reset button */}
                <div className="pt-6 border-t border-border">
                  <button
                    onClick={handleReset}
                    className="w-full py-3 px-4 rounded-xl border border-border bg-raised hover:bg-surface text-color text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:border-accent"
                  >
                    <RotateCcw className="w-4 h-4 text-accent" /> Reset to default
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
