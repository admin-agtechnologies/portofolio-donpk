// src/sections/Skills.tsx — HENDRIX PENKA
"use client";

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { Smartphone, Globe, Brain, Database, Terminal } from 'lucide-react';

interface SkillCategory {
  id: string;
  icon: React.ElementType;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    icon: Smartphone,
    skills: ['Flutter', 'Dart', 'React Native'],
  },
  {
    id: 'web',
    icon: Globe,
    skills: ['Next.js', 'Spring Boot', 'Java', 'Django', 'Python', 'Node.js'],
  },
  {
    id: 'ai',
    icon: Brain,
    skills: ['Machine Learning', 'Deep Learning', 'CNN', 'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas'],
  },
  {
    id: 'databases',
    icon: Database,
    skills: ['MySQL', 'PostgreSQL', 'Cassandra', 'SQL'],
  },
  {
    id: 'systems',
    icon: Terminal,
    skills: ['Linux', 'Windows Server', 'Docker', 'Git', 'Nagios', 'Snort', 'UML'],
  },
];

const categoryTranslations = {
  fr: {
    title: 'Competences',
    subtitle: 'Mon arsenal technique',
    mobile: 'Mobile',
    web: 'Web & Back-End',
    ai: 'IA & Data',
    databases: 'Bases de Donnees',
    systems: 'Systemes & Outils',
  },
  en: {
    title: 'Skills',
    subtitle: 'My technical arsenal',
    mobile: 'Mobile',
    web: 'Web & Back-End',
    ai: 'AI & Data',
    databases: 'Databases',
    systems: 'Systems & Tools',
  },
};

export default function Skills() {
  const { locale } = useLanguage();
  const t = locale === 'fr' ? categoryTranslations.fr : categoryTranslations.en;

  return (
    <section id="competences" className="section-padding bg-light-secondary dark:bg-dark-secondary">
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

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              className="glass-card-hover rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-accent/10">
                  <category.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold">
                  {t[category.id as keyof typeof t]}
                </h3>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    className="skill-tag"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages Section */}
        <motion.div
          className="mt-12 glass-card rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-bold mb-6 text-center">
            {locale === 'fr' ? 'Langues' : 'Languages'}
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">
                {locale === 'fr' ? 'Francais' : 'French'}
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-3 h-3 rounded-full bg-accent" />
                ))}
              </div>
              <p className="text-sm text-light-muted dark:text-dark-muted mt-2">
                {locale === 'fr' ? 'Langue maternelle' : 'Native language'}
              </p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">
                {locale === 'fr' ? 'Anglais' : 'English'}
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-3 h-3 rounded-full bg-accent" />
                ))}
                <div className="w-3 h-3 rounded-full bg-light-border dark:bg-dark-border" />
              </div>
              <p className="text-sm text-light-muted dark:text-dark-muted mt-2">
                {locale === 'fr' ? 'Technique' : 'Technical'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
