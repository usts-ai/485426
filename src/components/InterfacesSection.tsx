import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const interfaces = [
  {
    id: 'enfants',
    label: 'Enfants',
    emoji: '🧒',
    color: '#66BB6A',
    title: 'Interface Enfants',
    subtitle: 'Colorée et interactive',
    description: 'Un univers ludique avec des leçons, jeux et exercices adaptés. Retours visuels instantanés et récompenses à chaque étape.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0e?w=600&h=400&fit=crop',
    stats: [
      { label: 'Leçons', value: '120+' },
      { label: 'Jeux', value: '45' },
      { label: 'Badges', value: '30' },
    ],
  },
  {
    id: 'parents',
    label: 'Parents',
    emoji: '👨‍👩‍👧',
    color: '#87CEFA',
    title: 'Interface Parents',
    subtitle: 'Suivi en temps réel',
    description: 'Consultez les progrès de vos enfants, recevez des rapports détaillés et encouragez-les avec des messages personnalisés.',
    image: 'https://images.unsplash.com/photo-1476703993599-0035a21b0a50?w=600&h=400&fit=crop',
    stats: [
      { label: 'Rapports', value: 'Hebdo' },
      { label: 'Alertes', value: 'Smart' },
      { label: 'Profils', value: 'Multi' },
    ],
  },
  {
    id: 'educateurs',
    label: 'Éducateurs',
    emoji: '👩‍🏫',
    color: '#FFD700',
    title: 'Interface Éducateurs',
    subtitle: 'Outils pédagogiques',
    description: 'Analysez les performances de la classe, assignez des exercices et adaptez le parcours à chaque élève.',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop',
    stats: [
      { label: 'Classes', value: 'Illimité' },
      { label: 'Analyses', value: 'Avancées' },
      { label: 'Devoirs', value: 'Auto' },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    emoji: '⚙️',
    color: '#9C88FF',
    title: 'Interface Administration',
    subtitle: 'Gestion centralisée',
    description: 'Dashboard complet pour gérer utilisateurs, contenus éducatifs, thèmes et sessions depuis une interface unique.',
    image: 'https://images.unsplash.com/photo-1488190211105-8b0c65af55b3?w=600&h=400&fit=crop',
    stats: [
      { label: 'Utilisateurs', value: '10K+' },
      { label: 'Contenus', value: '500+' },
      { label: 'Thèmes', value: '12' },
    ],
  },
];

const InterfacesSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const current = interfaces[active];

  return (
    <section id="interfaces" className="py-20 sm:py-28 bg-gradient-to-b from-[#f0fdf0] via-[#e8f4fd] to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#66BB6A] via-[#87CEFA] to-[#FFD700]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#87CEFA]/10 text-[#4a9fd4] text-sm font-bold mb-4">
            4 Interfaces
          </span>
          <h2 className="font-fredoka text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333] mb-4">
            Une app, <span className="gradient-text">quatre univers</span>
          </h2>
          <p className="text-[#666] text-base sm:text-lg max-w-2xl mx-auto">
            Chaque utilisateur dispose d&apos;une interface sur mesure, pensée pour ses besoins spécifiques.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {interfaces.map((iface, i) => (
            <motion.button
              key={iface.id}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-4 sm:px-6 py-3 rounded-2xl font-fredoka font-bold text-sm sm:text-base transition-all ${
                active === i
                  ? 'text-white shadow-lg'
                  : 'text-[#666] bg-white/80 hover:bg-white'
              }`}
              style={active === i ? { backgroundColor: iface.color } : {}}
            >
              <span className="mr-2">{iface.emoji}</span>
              {iface.label}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <div className="relative order-2 lg:order-1">
              <div
                className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl"
                style={{ background: `linear-gradient(135deg, ${current.color}40, transparent)` }}
              />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-56 sm:h-72 lg:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                  {current.stats.map((stat) => (
                    <div key={stat.label} className="flex-1 glass rounded-xl p-3 text-center">
                      <p className="font-fredoka text-lg font-bold text-[#333]">{stat.value}</p>
                      <p className="text-xs text-[#666] font-semibold">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-block text-4xl mb-4"
              >
                {current.emoji}
              </motion.span>
              <h3 className="font-fredoka text-2xl sm:text-3xl lg:text-4xl font-bold text-[#333] mb-2">
                {current.title}
              </h3>
              <p className="text-sm font-bold mb-4" style={{ color: current.color }}>
                {current.subtitle}
              </p>
              <p className="text-[#666] text-base leading-relaxed mb-8">
                {current.description}
              </p>
              <motion.button
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-fredoka font-bold text-white shadow-lg"
                style={{ backgroundColor: current.color }}
              >
                Découvrir
                <span>→</span>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default InterfacesSection;
