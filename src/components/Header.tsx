// src/components/Header.tsx — HENDRIX PENKA
"use client";

import { useState, useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';

const navItems = {
  fr: [
    { href: '#accueil', label: 'Accueil' },
    { href: '#apropos', label: 'A propos' },
    { href: '#experience', label: 'Experience' },
    { href: '#projets', label: 'Projets' },
    { href: '#competences', label: 'Competences' },
    { href: '#contact', label: 'Contact' },
  ],
  en: [
    { href: '#accueil', label: 'Home' },
    { href: '#apropos', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projets', label: 'Projects' },
    { href: '#competences', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ],
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { locale, setLocale } = useLanguage();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentNavItems = locale === 'fr' ? navItems.fr : navItems.en;

  const toggleLanguage = () => {
    setLocale(locale === 'fr' ? 'en' : 'fr');
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-light-background/80 dark:bg-dark-background/80 backdrop-blur-lg shadow-lg shadow-accent/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#accueil"
            className="text-2xl font-bold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="gradient-text">HP</span>
            <span className="text-light-muted dark:text-dark-muted">.</span>
          </motion.a>

          {/* Desktop Navigation */}
          <motion.ul
            className="hidden md:flex items-center gap-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {currentNavItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-light-muted dark:text-dark-muted hover:text-accent transition-colors duration-300 text-sm font-medium relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </motion.ul>

          {/* Actions */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg hover:bg-light-tertiary dark:hover:bg-dark-tertiary transition-colors duration-300"
              aria-label="Toggle language"
            >
              <Globe className="w-5 h-5 text-light-muted dark:text-dark-muted" />
            </button>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-light-tertiary dark:hover:bg-dark-tertiary transition-colors duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-dark-muted" />
                ) : (
                  <Moon className="w-5 h-5 text-light-muted" />
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-light-tertiary dark:hover:bg-dark-tertiary transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </motion.div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 overflow-hidden"
            >
              <div className="glass-card rounded-2xl p-4">
                <ul className="flex flex-col gap-2">
                  {currentNavItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-xl text-light-muted dark:text-dark-muted hover:text-accent hover:bg-accent/10 transition-all duration-300"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
