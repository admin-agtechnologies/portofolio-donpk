// src/sections/About.tsx — HENDRIX PENKA
"use client";

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { Code2, Smartphone, Brain, Shield, GraduationCap, MapPin } from 'lucide-react';

const highlights = [
  { icon: Smartphone, labelFr: 'Dev Mobile', labelEn: 'Mobile Dev' },
  { icon: Code2, labelFr: 'Fullstack', labelEn: 'Fullstack' },
  { icon: Brain, labelFr: 'IA Appliquee', labelEn: 'Applied AI' },
  { icon: Shield, labelFr: 'Securite SI', labelEn: 'InfoSec' },
];

export default function About() {
  const { locale } = useLanguage();

  const translations = {
    fr: {
      title: 'A Propos',
      subtitle: 'Qui suis-je ?',
      paragraph1: 'Je suis une ingenieure Mobile et Fullstack en 5e annee a l\'Ecole Nationale Superieure Polytechnique de Yaounde (ENSPY), specialisee en Genie Informatique avec une orientation Logiciel et Intelligence Artificielle.',
      paragraph2: 'Ma passion pour le developpement mobile m\'a amenee a maitriser Flutter et React Native, me permettant de concevoir des applications performantes et elegantes. Je suis egalement competente en developpement backend avec Next.js, Spring Boot et Django.',
      paragraph3: 'Mon expertise s\'etend a l\'IA appliquee, notamment le Machine Learning, le Deep Learning et le traitement d\'images medicales. J\'ai aussi une solide experience en securite des systemes d\'information acquise lors de mes stages professionnels.',
      education: 'Formation',
      school: 'ENSPY - Genie Informatique',
      year: '2021 - Present (5e annee)',
      location: 'Yaounde, Cameroun',
    },
    en: {
      title: 'About',
      subtitle: 'Who am I?',
      paragraph1: 'I am a Mobile and Fullstack Engineer in my 5th year at the National Advanced School of Engineering of Yaounde (ENSPY), specialized in Computer Engineering with a focus on Software and Artificial Intelligence.',
      paragraph2: 'My passion for mobile development has led me to master Flutter and React Native, enabling me to design high-performance and elegant applications. I am also proficient in backend development with Next.js, Spring Boot, and Django.',
      paragraph3: 'My expertise extends to applied AI, including Machine Learning, Deep Learning, and medical image processing. I also have solid experience in information systems security gained during my professional internships.',
      education: 'Education',
      school: 'ENSPY - Computer Engineering',
      year: '2021 - Present (5th year)',
      location: 'Yaounde, Cameroon',
    },
  };

  const t = locale === 'fr' ? translations.fr : translations.en;

  return (
    <section id="apropos" className="section-padding">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-3">
            {t.title}
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-balance">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-light-muted dark:text-dark-muted text-lg leading-relaxed">
              {t.paragraph1}
            </p>
            <p className="text-light-muted dark:text-dark-muted text-lg leading-relaxed">
              {t.paragraph2}
            </p>
            <p className="text-light-muted dark:text-dark-muted text-lg leading-relaxed">
              {t.paragraph3}
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="glass-card-hover rounded-xl p-4 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <item.icon className="w-8 h-8 text-accent mx-auto mb-2" />
                  <span className="text-sm font-medium">
                    {locale === 'fr' ? item.labelFr : item.labelEn}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            className="glass-card rounded-2xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-accent/10">
                <GraduationCap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-bold">{t.education}</h3>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg">{t.school}</h4>
                <p className="text-light-muted dark:text-dark-muted text-sm">
                  {locale === 'fr' ? 'Specialisation: Logiciel & IA' : 'Specialization: Software & AI'}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-light-muted dark:text-dark-muted">
                <span className="w-2 h-2 rounded-full bg-accent" />
                {t.year}
              </div>

              <div className="flex items-center gap-2 text-sm text-light-muted dark:text-dark-muted">
                <MapPin className="w-4 h-4 text-accent" />
                {t.location}
              </div>
            </div>

            {/* Baccalaureat */}
            <div className="mt-6 pt-6 border-t border-light-border dark:border-dark-border">
              <h4 className="font-semibold">Baccalaureat C</h4>
              <p className="text-light-muted dark:text-dark-muted text-sm">
                College La Retraite - 2021
              </p>
              <span className="inline-block mt-2 px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
                Mention Bien
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
