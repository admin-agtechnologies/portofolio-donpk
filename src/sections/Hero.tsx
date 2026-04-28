// src/sections/Hero.tsx — HENDRIX PENKA
"use client";

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '@/hooks/useLanguage';
import Typed from 'typed.js';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/HendrixPenka', icon: FaGithub },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/hendrix-penka', icon: FaLinkedin },
  { name: 'Email', href: 'mailto:hendrixpenka2@gmail.com', icon: Mail },
];

export default function Hero() {
  const { locale } = useLanguage();
  const typedRef = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);

  const translations = {
    fr: {
      greeting: 'Bonjour, je suis',
      name: 'Hendrix Penka',
      roles: ['Ingenieure Mobile', 'Developpeur Fullstack', 'Passionnee IA', 'Flutter Expert'],
      description: 'Ingenieure Mobile et Fullstack en 5e annee a l\'ENSPY, specialisee en Flutter et React Native. Competente en IA appliquee et en securite des systemes d\'information.',
      downloadCV: 'Telecharger CV',
      viewProjects: 'Voir mes projets',
      scrollDown: 'Defiler vers le bas',
    },
    en: {
      greeting: 'Hello, I am',
      name: 'Hendrix Penka',
      roles: ['Mobile Engineer', 'Fullstack Developer', 'AI Enthusiast', 'Flutter Expert'],
      description: 'Mobile and Fullstack Engineer in 5th year at ENSPY, specialized in Flutter and React Native. Skilled in applied AI and information systems security.',
      downloadCV: 'Download CV',
      viewProjects: 'View Projects',
      scrollDown: 'Scroll down',
    },
  };

  const t = locale === 'fr' ? translations.fr : translations.en;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && typedRef.current) {
      const typed = new Typed(typedRef.current, {
        strings: t.roles,
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
      });
      return () => typed.destroy();
    }
  }, [mounted, t.roles]);

  if (!mounted) {
    return <section id="accueil" className="min-h-screen flex items-center" />;
  }

  return (
    <section id="accueil" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow animate-delay-500" />

      <div className="container mx-auto max-w-6xl px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Greeting */}
            <motion.p
              className="text-light-muted dark:text-dark-muted text-lg mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {t.greeting}
            </motion.p>

            {/* Name */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="gradient-text">{t.name}</span>
            </motion.h1>

            {/* Typed Roles */}
            <motion.div
              className="text-xl md:text-2xl lg:text-3xl font-medium text-light-muted dark:text-dark-muted mb-6 h-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span ref={typedRef} />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-light-muted dark:text-dark-muted text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {t.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href={locale === 'fr' ? '/CV_HENDRIX_PENKA_FR.pdf' : '/CV_HENDRIX_PENKA_EN.pdf'}
                download
                className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Download className="w-5 h-5" />
                {t.downloadCV}
              </a>
              <a
                href="#projets"
                className="btn-outline w-full sm:w-auto text-center"
              >
                {t.viewProjects}
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-light-tertiary dark:bg-dark-tertiary hover:bg-accent/20 hover:text-accent transition-all duration-300"
                  aria-label={link.name}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Gradient Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent via-secondary to-accent animate-gradient p-1">
                <div className="w-full h-full rounded-full bg-light-background dark:bg-dark-background" />
              </div>
              
              {/* Image Container */}
              <div className="absolute inset-2 rounded-full overflow-hidden bg-light-tertiary dark:bg-dark-tertiary">
                <img
                  src="/profile-photo.jpg"
                  alt="Hendrix Penka"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              
              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-2 -right-2 px-4 py-2 rounded-xl glass-card shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-sm font-medium gradient-text">ENSPY 5e Annee</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#apropos"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-light-muted dark:text-dark-muted hover:text-accent transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <span className="text-sm">{t.scrollDown}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
