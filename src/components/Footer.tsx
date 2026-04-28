// src/components/Footer.tsx — HENDRIX PENKA
"use client";

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '@/hooks/useLanguage';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/HendrixPenka',
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/hendrix-penka',
    icon: FaLinkedin,
  },
  {
    name: 'Email',
    href: 'mailto:hendrixpenka2@gmail.com',
    icon: Mail,
  },
];

export default function Footer() {
  const { locale } = useLanguage();
  const currentYear = new Date().getFullYear();

  const translations = {
    fr: {
      description: "Ingenieure Mobile et Fullstack specialisee en Flutter, React Native et Next.js. Passionnee par l'IA appliquee et la creation de solutions innovantes.",
      navigation: 'Navigation',
      contact: 'Contact',
      links: [
        { href: '#accueil', label: 'Accueil' },
        { href: '#apropos', label: 'A propos' },
        { href: '#experience', label: 'Experience' },
        { href: '#projets', label: 'Projets' },
        { href: '#competences', label: 'Competences' },
        { href: '#contact', label: 'Contact' },
      ],
      copyright: 'Tous droits reserves.',
      madeWith: 'Developpe',
      inLocation: 'a Yaounde',
    },
    en: {
      description: 'Mobile and Fullstack Engineer specialized in Flutter, React Native, and Next.js. Passionate about applied AI and creating innovative solutions.',
      navigation: 'Navigation',
      contact: 'Contact',
      links: [
        { href: '#accueil', label: 'Home' },
        { href: '#apropos', label: 'About' },
        { href: '#experience', label: 'Experience' },
        { href: '#projets', label: 'Projects' },
        { href: '#competences', label: 'Skills' },
        { href: '#contact', label: 'Contact' },
      ],
      copyright: 'All rights reserved.',
      madeWith: 'Developed',
      inLocation: 'in Yaounde',
    },
  };

  const t = locale === 'fr' ? translations.fr : translations.en;

  return (
    <footer className="border-t border-light-border dark:border-dark-border bg-light-secondary dark:bg-dark-secondary">
      <div className="container mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#accueil" className="text-2xl font-bold inline-block mb-4">
              <span className="gradient-text">Hendrix Penka</span>
            </a>
            <p className="text-light-muted dark:text-dark-muted text-sm leading-relaxed">
              {t.description}
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-sm font-bold uppercase tracking-widest mb-4">
              {t.navigation}
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {t.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-light-muted dark:text-dark-muted hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-sm font-bold uppercase tracking-widest mb-4">
              {t.contact}
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hendrixpenka2@gmail.com"
                  className="flex items-center gap-3 text-sm text-light-muted dark:text-dark-muted hover:text-accent transition-colors duration-300"
                >
                  <Mail className="w-4 h-4 text-accent" />
                  hendrixpenka2@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+237677961717"
                  className="flex items-center gap-3 text-sm text-light-muted dark:text-dark-muted hover:text-accent transition-colors duration-300"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  +237 677 961 717
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-light-muted dark:text-dark-muted">
                <MapPin className="w-4 h-4 text-accent" />
                Yaounde, Cameroun
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <div className="border-t border-light-border dark:border-dark-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-sm text-light-muted dark:text-dark-muted">
            {currentYear} Hendrix Penka. {t.copyright}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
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
          </div>

          {/* Location */}
          <p className="text-sm text-light-muted dark:text-dark-muted">
            {t.madeWith} {t.inLocation}
          </p>
        </div>
      </div>
    </footer>
  );
}
