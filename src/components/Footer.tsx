import React from 'react';
import { motion } from 'framer-motion';

const socialLinks = [
  { name: 'Facebook', icon: 'f', color: '#1877F2' },
  { name: 'Instagram', icon: 'in', color: '#E4405F' },
  { name: 'YouTube', icon: '▶', color: '#FF0000' },
  { name: 'LinkedIn', icon: 'in', color: '#0A66C2' },
];

const footerLinks = [
  {
    title: 'Produit',
    links: ['Fonctionnalités', 'Tarifs', 'Télécharger', 'FAQ'],
  },
  {
    title: 'Ressources',
    links: ['Blog', 'Guides parents', 'Espace éducateurs', 'Centre aide'],
  },
  {
    title: 'Légal',
    links: ['Mentions légales', 'Confidentialité', 'CGU', 'Cookies'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative bg-gradient-to-b from-[#1a2a4a] to-[#0f1a2e] text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="bubble w-64 h-64 bg-[#87CEFA]/10 -top-20 -left-20" />
        <div className="bubble w-48 h-48 bg-[#66BB6A]/10 top-1/2 right-10" />
        <div className="bubble w-32 h-32 bg-[#FFD700]/10 bottom-10 left-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#87CEFA] via-[#66BB6A] to-[#FFD700] flex items-center justify-center">
                <span className="font-fredoka text-white text-xl font-bold">E</span>
              </div>
              <span className="font-fredoka text-2xl font-bold">
                Edu<span className="text-[#66BB6A]">Quest</span>
              </span>
            </motion.div>
            <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">
              L&apos;application mobile qui transforme l&apos;apprentissage en aventure ludique pour les enfants, avec un suivi complet pour parents et éducateurs.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.15, y: -4 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-sm font-bold hover:bg-white/20 transition-colors border border-white/10"
                  style={{ '--hover-color': social.color } as React.CSSProperties}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="font-fredoka text-lg font-bold mb-4 text-[#87CEFA]">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-white/60 text-sm hover:text-white transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-white/50 text-sm text-center sm:text-left">
            © 2026 EduQuest. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/50">
            <motion.a href="#" whileHover={{ color: '#87CEFA' }} className="hover:text-[#87CEFA] transition-colors">
              Politique de confidentialité
            </motion.a>
            <span>•</span>
            <motion.a href="#" whileHover={{ color: '#87CEFA' }} className="hover:text-[#87CEFA] transition-colors">
              Conditions d&apos;utilisation
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
