// src/sections/Contact.tsx — HENDRIX PENKA
"use client";

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const contactInfo = [
  {
    icon: Mail,
    labelFr: 'Email',
    labelEn: 'Email',
    value: 'hendrixpenka2@gmail.com',
    href: 'mailto:hendrixpenka2@gmail.com',
  },
  {
    icon: Phone,
    labelFr: 'Telephone',
    labelEn: 'Phone',
    value: '+237 677 961 717',
    href: 'tel:+237677961717',
  },
  {
    icon: MapPin,
    labelFr: 'Localisation',
    labelEn: 'Location',
    value: 'Yaounde, Cameroun',
    href: null,
  },
];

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
];

const contactTranslations = {
  fr: {
    title: 'Contact',
    subtitle: 'Travaillons ensemble',
    description: 'Vous avez un projet en tete ou souhaitez discuter d\'une collaboration ? N\'hesitez pas a me contacter. Je suis toujours ouverte a de nouvelles opportunites et defis.',
    cta: 'Envoyez-moi un message',
    followMe: 'Suivez-moi',
  },
  en: {
    title: 'Contact',
    subtitle: 'Let\'s work together',
    description: 'Have a project in mind or want to discuss a collaboration? Feel free to reach out. I\'m always open to new opportunities and challenges.',
    cta: 'Send me a message',
    followMe: 'Follow me',
  },
};

export default function Contact() {
  const { locale } = useLanguage();
  const t = locale === 'fr' ? contactTranslations.fr : contactTranslations.en;

  return (
    <section id="contact" className="section-padding">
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

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-light-muted dark:text-dark-muted text-lg leading-relaxed mb-8">
              {t.description}
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.value}
                  className="glass-card-hover rounded-xl p-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      className="flex items-center gap-4 group"
                    >
                      <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                        <info.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-light-muted dark:text-dark-muted">
                          {locale === 'fr' ? info.labelFr : info.labelEn}
                        </p>
                        <p className="font-medium group-hover:text-accent transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-accent/10">
                        <info.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-light-muted dark:text-dark-muted">
                          {locale === 'fr' ? info.labelFr : info.labelEn}
                        </p>
                        <p className="font-medium">{info.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm font-medium mb-3 text-light-muted dark:text-dark-muted">
                {t.followMe}
              </p>
              <div className="flex gap-3">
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
            </div>
          </motion.div>

          {/* Right Side - CTA Card */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-accent to-secondary flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {locale === 'fr' ? 'Prete a collaborer' : 'Ready to collaborate'}
                </h3>

                <p className="text-light-muted dark:text-dark-muted mb-8">
                  {locale === 'fr'
                    ? 'Projets mobiles, web ou IA - je suis disponible pour relever de nouveaux defis.'
                    : 'Mobile, web, or AI projects - I\'m available to take on new challenges.'
                  }
                </p>

                <a
                  href="mailto:hendrixpenka2@gmail.com"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  {t.cta}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
