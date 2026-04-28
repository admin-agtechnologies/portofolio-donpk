// src/sections/Experience.tsx — HENDRIX PENKA
"use client";

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { Building2, Calendar, MapPin, ChevronRight } from 'lucide-react';

interface Experience {
  id: string;
  period: string;
  location: string;
}

const experiences: Experience[] = [
  { id: 'bendo', period: 'Juil. - Sept. 2025', location: 'Yaounde' },
  { id: 'financial', period: 'Juil. - Aout 2024', location: 'Yaounde' },
  { id: 'spgi', period: 'Juin - Aout 2022', location: 'Yaounde' },
];

const experienceTranslations = {
  fr: {
    title: 'Experience',
    subtitle: 'Mon parcours professionnel',
    bendo: {
      title: 'Stagiaire - Developpement Logiciel & Traitement du Signal',
      company: 'BENDO',
      tasks: [
        'Refonte d\'une application bureautique de depistage de la surdite via analyse OEA/PEA',
        'Implementation d\'un systeme automatise d\'envoi de rapports par email post-examen',
      ],
    },
    financial: {
      title: 'Stagiaire - Securite des Systemes d\'Information (RSSI)',
      company: 'Financial House S.A.',
      tasks: [
        'Deploiement d\'une solution de replication DNS sur Ubuntu pour la haute disponibilite des services',
        'Audit de securite des systemes (controle des vulnerabilites, analyse des risques RSSI)',
      ],
    },
    spgi: {
      title: 'Stagiaire - Administration Reseau',
      company: 'SPGI',
      tasks: [
        'Configuration reseau (redondance, haute disponibilite)',
        'Monitoring Nagios, detection d\'intrusion Snort',
      ],
    },
  },
  en: {
    title: 'Experience',
    subtitle: 'My professional journey',
    bendo: {
      title: 'Intern - Software Development & Signal Processing',
      company: 'BENDO',
      tasks: [
        'Redesign of a desktop application for hearing loss screening via OAE/ABR analysis',
        'Implementation of an automated system for sending reports by email post-examination',
      ],
    },
    financial: {
      title: 'Intern - Information Systems Security (CISO)',
      company: 'Financial House S.A.',
      tasks: [
        'Deployment of a DNS replication solution on Ubuntu for high availability of services',
        'Security audit of systems (vulnerability control, CISO risk analysis)',
      ],
    },
    spgi: {
      title: 'Intern - Network Administration',
      company: 'SPGI',
      tasks: [
        'Network configuration (redundancy, high availability)',
        'Nagios monitoring, Snort intrusion detection',
      ],
    },
  },
};

export default function Experience() {
  const { locale } = useLanguage();
  const t = locale === 'fr' ? experienceTranslations.fr : experienceTranslations.en;

  return (
    <section id="experience" className="section-padding bg-light-secondary dark:bg-dark-secondary">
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

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-secondary to-accent/50 transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => {
            const expData = t[exp.id as keyof typeof t] as { title: string; company: string; tasks: string[] };
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                className={`relative flex flex-col md:flex-row items-start mb-12 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-light-background dark:border-dark-secondary transform md:-translate-x-1/2 shadow-lg shadow-accent/50 z-10" />

                {/* Content */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="glass-card-hover rounded-2xl p-6">
                    {/* Period & Location */}
                    <div className={`flex items-center gap-4 mb-4 text-sm text-light-muted dark:text-dark-muted ${isEven ? 'md:justify-end' : ''}`}>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-accent" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-accent" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold mb-2">
                      {expData.title}
                    </h3>

                    {/* Company */}
                    <div className={`flex items-center gap-2 mb-4 ${isEven ? 'md:justify-end' : ''}`}>
                      <Building2 className="w-4 h-4 text-accent" />
                      <span className="font-medium text-accent">{expData.company}</span>
                    </div>

                    {/* Tasks */}
                    <ul className="space-y-2">
                      {expData.tasks.map((task, taskIndex) => (
                        <li
                          key={taskIndex}
                          className={`flex items-start gap-2 text-sm text-light-muted dark:text-dark-muted ${
                            isEven ? 'md:flex-row-reverse md:text-right' : ''
                          }`}
                        >
                          <ChevronRight className={`w-4 h-4 text-accent flex-shrink-0 mt-0.5 ${isEven ? 'md:rotate-180' : ''}`} />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
