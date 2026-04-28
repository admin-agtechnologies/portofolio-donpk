// src/sections/Education.tsx — HENDRIX PENKA
"use client";

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

interface EducationItem {
  id: string;
  period: string;
  location: string;
  badge?: string;
}

const educationItems: EducationItem[] = [
  {
    id: 'engineering',
    period: '2021 - Present',
    location: 'Yaounde, Cameroun',
  },
  {
    id: 'baccalaureat',
    period: '2021',
    location: 'Yaounde, Cameroun',
    badge: 'Mention Bien',
  },
];

const educationTranslations = {
  fr: {
    title: 'Formation',
    subtitle: 'Mon parcours academique',
    engineering: {
      degree: 'Ingenieur Genie Informatique',
      institution: 'Ecole Nationale Superieure Polytechnique de Yaounde (ENSPY)',
      details: 'Specialisation: Logiciel & Intelligence Artificielle',
      status: '5e annee - En cours',
    },
    baccalaureat: {
      degree: 'Baccalaureat C',
      institution: 'College La Retraite',
      details: 'Formation scientifique avec option Mathematiques et Physique',
      status: 'Diplome obtenu',
    },
  },
  en: {
    title: 'Education',
    subtitle: 'My academic journey',
    engineering: {
      degree: 'Computer Engineering Degree',
      institution: 'National Advanced School of Engineering of Yaounde (ENSPY)',
      details: 'Specialization: Software & Artificial Intelligence',
      status: '5th year - In progress',
    },
    baccalaureat: {
      degree: 'Baccalaureat C (Science)',
      institution: 'College La Retraite',
      details: 'Scientific education with Mathematics and Physics focus',
      status: 'Graduated',
    },
  },
};

export default function Education() {
  const { locale } = useLanguage();
  const t = locale === 'fr' ? educationTranslations.fr : educationTranslations.en;

  return (
    <section id="formation" className="section-padding">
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

        {/* Education Cards */}
        <div className="max-w-3xl mx-auto space-y-8">
          {educationItems.map((item, index) => {
            const itemData = t[item.id as keyof typeof t] as {
              degree: string;
              institution: string;
              details: string;
              status: string;
            };

            return (
              <motion.div
                key={item.id}
                className="glass-card-hover rounded-2xl p-8 relative overflow-hidden"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />

                <div className="relative">
                  {/* Icon & Status */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-accent/10">
                      <GraduationCap className="w-6 h-6 text-accent" />
                    </div>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent">
                      {itemData.status}
                    </span>
                  </div>

                  {/* Degree */}
                  <h3 className="text-xl font-bold mb-2">
                    {itemData.degree}
                  </h3>

                  {/* Institution */}
                  <p className="text-accent font-medium mb-4">
                    {itemData.institution}
                  </p>

                  {/* Details */}
                  <p className="text-light-muted dark:text-dark-muted mb-4">
                    {itemData.details}
                  </p>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-light-muted dark:text-dark-muted">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      {item.location}
                    </span>
                    {item.badge && (
                      <span className="flex items-center gap-2 text-accent">
                        <Award className="w-4 h-4" />
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
