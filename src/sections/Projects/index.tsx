// src/sections/Projects/index.tsx — HENDRIX PENKA
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { ExternalLink, X, ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

interface Project {
  id: string;
  category: 'academic' | 'hackathon' | 'web';
  technologies: string[];
  year: string;
  image?: string;
  repoUrl?: string;
  liveUrl?: string;
}

const projects: Project[] = [
  {
    id: 'melanoma',
    category: 'academic',
    technologies: ['Python', 'TensorFlow', 'CNN', 'Scikit-learn'],
    year: '2025',
  },
  {
    id: 'freelance-driver',
    category: 'web',
    technologies: ['Next.js', 'Spring Boot', 'PostgreSQL', 'REST API'],
    year: '2025',
  },
  {
    id: 'ecommerce',
    category: 'hackathon',
    technologies: ['Flutter', 'Dart', 'MySQL'],
    year: '2024',
  },
];

const projectTranslations = {
  fr: {
    title: 'Projets',
    subtitle: 'Mes realisations',
    categories: {
      all: 'Tous',
      academic: 'Academique',
      hackathon: 'Hackathon',
      web: 'Web',
    },
    viewProject: 'Voir le projet',
    viewCode: 'Code source',
    close: 'Fermer',
    projects: {
      melanoma: {
        title: 'Classificateur de Melanome par Image',
        description: 'Pipeline ML/DL pour la classification d\'images medicales dermoscopiques.',
        details: 'Projet IA utilisant des reseaux de neurones convolutifs (CNN) avec TensorFlow et Scikit-learn pour detecter automatiquement les melanomes a partir d\'images dermoscopiques. Le modele atteint une precision elevee grace a l\'augmentation de donnees et au transfer learning.',
        features: [
          'Preprocessing des images dermoscopiques',
          'Architecture CNN optimisee',
          'Data augmentation avancee',
          'Evaluation avec metriques medicales',
        ],
      },
      'freelance-driver': {
        title: 'Plateforme Freelance Driver',
        description: 'Application web complete pour la gestion de chauffeurs freelance.',
        details: 'Plateforme full-stack permettant la mise en relation entre chauffeurs freelance et clients. Backend robuste avec Spring Boot et PostgreSQL, frontend moderne avec Next.js.',
        features: [
          'Authentification securisee',
          'Gestion des reservations en temps reel',
          'Systeme de notation et avis',
          'Dashboard administrateur',
        ],
      },
      ecommerce: {
        title: 'Application E-Commerce Mobile',
        description: 'Application mobile de commerce electronique developpee lors d\'un hackathon.',
        details: 'Application Flutter complete avec backend MySQL, realisee en 48h lors du hackathon inter-promotion ENSPY. 4e place parmi plus de 20 equipes participantes.',
        features: [
          'Catalogue produits dynamique',
          'Panier et checkout',
          'Gestion des commandes',
          'Interface utilisateur intuitive',
        ],
      },
    },
  },
  en: {
    title: 'Projects',
    subtitle: 'My achievements',
    categories: {
      all: 'All',
      academic: 'Academic',
      hackathon: 'Hackathon',
      web: 'Web',
    },
    viewProject: 'View project',
    viewCode: 'Source code',
    close: 'Close',
    projects: {
      melanoma: {
        title: 'Melanoma Image Classifier',
        description: 'ML/DL pipeline for dermoscopic medical image classification.',
        details: 'AI project using Convolutional Neural Networks (CNN) with TensorFlow and Scikit-learn to automatically detect melanomas from dermoscopic images. The model achieves high accuracy through data augmentation and transfer learning.',
        features: [
          'Dermoscopic image preprocessing',
          'Optimized CNN architecture',
          'Advanced data augmentation',
          'Medical metrics evaluation',
        ],
      },
      'freelance-driver': {
        title: 'Freelance Driver Platform',
        description: 'Complete web application for freelance driver management.',
        details: 'Full-stack platform connecting freelance drivers with clients. Robust backend with Spring Boot and PostgreSQL, modern frontend with Next.js.',
        features: [
          'Secure authentication',
          'Real-time booking management',
          'Rating and review system',
          'Admin dashboard',
        ],
      },
      ecommerce: {
        title: 'E-Commerce Mobile App',
        description: 'Mobile e-commerce application developed during a hackathon.',
        details: 'Complete Flutter application with MySQL backend, built in 48 hours during the ENSPY inter-class hackathon. 4th place among more than 20 participating teams.',
        features: [
          'Dynamic product catalog',
          'Cart and checkout',
          'Order management',
          'Intuitive user interface',
        ],
      },
    },
  },
};

type CategoryFilter = 'all' | 'academic' | 'hackathon' | 'web';

export default function Projects() {
  const { locale } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const t = locale === 'fr' ? projectTranslations.fr : projectTranslations.en;

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const filters: CategoryFilter[] = ['all', 'academic', 'hackathon', 'web'];

  return (
    <section id="projets" className="section-padding">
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

        {/* Filter Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-accent text-white shadow-lg shadow-accent/30'
                  : 'bg-light-tertiary dark:bg-dark-tertiary hover:bg-accent/20 hover:text-accent'
              }`}
            >
              {t.categories[filter]}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const projectData = t.projects[project.id as keyof typeof t.projects];
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card-hover rounded-2xl overflow-hidden group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Image Placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-accent/20 to-secondary/20 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-bold gradient-text opacity-50">
                        {project.id.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    {/* Overlay on Hover */}
                    <div className="absolute inset-0 bg-accent/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white font-medium">{t.viewProject}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-accent/10 text-accent">
                        {t.categories[project.category]}
                      </span>
                      <span className="text-xs text-light-muted dark:text-dark-muted">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                      {projectData.title}
                    </h3>

                    <p className="text-sm text-light-muted dark:text-dark-muted mb-4 line-clamp-2">
                      {projectData.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-1 rounded-md bg-light-tertiary dark:bg-dark-tertiary"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-xs px-2 py-1 rounded-md bg-light-tertiary dark:bg-dark-tertiary">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="bg-light-secondary dark:bg-dark-secondary rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const projectData = t.projects[selectedProject.id as keyof typeof t.projects];
                  return (
                    <>
                      {/* Modal Header */}
                      <div className="p-6 border-b border-light-border dark:border-dark-border flex items-center justify-between">
                        <div>
                          <span className="text-xs font-medium px-3 py-1 rounded-full bg-accent/10 text-accent">
                            {t.categories[selectedProject.category]}
                          </span>
                          <h3 className="text-2xl font-bold mt-3">{projectData.title}</h3>
                        </div>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="p-2 rounded-xl hover:bg-light-tertiary dark:hover:bg-dark-tertiary transition-colors"
                          aria-label={t.close}
                        >
                          <X className="w-6 h-6" />
                        </button>
                      </div>

                      {/* Modal Content */}
                      <div className="p-6 space-y-6">
                        <p className="text-light-muted dark:text-dark-muted leading-relaxed">
                          {projectData.details}
                        </p>

                        {/* Features */}
                        <div>
                          <h4 className="font-bold mb-3">Features</h4>
                          <ul className="space-y-2">
                            {projectData.features.map((feature, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-light-muted dark:text-dark-muted">
                                <ChevronRight className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="font-bold mb-3">Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedProject.technologies.map((tech) => (
                              <span key={tech} className="skill-tag">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-4">
                          {selectedProject.liveUrl && (
                            <a
                              href={selectedProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary flex items-center gap-2"
                            >
                              <ExternalLink className="w-4 h-4" />
                              {t.viewProject}
                            </a>
                          )}
                          {selectedProject.repoUrl && (
                            <a
                              href={selectedProject.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline flex items-center gap-2"
                            >
                              <FaGithub className="w-4 h-4" />
                              {t.viewCode}
                            </a>
                          )}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
