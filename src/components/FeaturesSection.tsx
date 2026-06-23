import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: '🎮',
    title: 'Parcours gamifié',
    description: 'Défis quotidiens, badges et récompenses pour maintenir la motivation des enfants.',
    color: '#66BB6A',
    gradient: 'from-[#66BB6A]/20 to-[#66BB6A]/5',
  },
  {
    icon: '📊',
    title: 'Suivi des progrès',
    description: 'Tableaux de bord détaillés pour parents et éducateurs avec analyses en temps réel.',
    color: '#87CEFA',
    gradient: 'from-[#87CEFA]/20 to-[#87CEFA]/5',
  },
  {
    icon: '🧩',
    title: 'Jeux interactifs',
    description: 'Exercices ludiques adaptés à chaque niveau, inspirés des meilleures apps éducatives.',
    color: '#FFD700',
    gradient: 'from-[#FFD700]/20 to-[#FFD700]/5',
  },
  {
    icon: '🔔',
    title: 'Rappels intelligents',
    description: "Notifications push personnalisées pour encourager les sessions d'apprentissage.",
    color: '#9C88FF',
    gradient: 'from-[#9C88FF]/20 to-[#9C88FF]/5',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Espace familial',
    description: 'Interface dédiée aux parents pour suivre et encourager les progrès de leurs enfants.',
    color: '#FF6B9D',
    gradient: 'from-[#FF6B9D]/20 to-[#FF6B9D]/5',
  },
  {
    icon: '⚙️',
    title: 'Administration complète',
    description: 'Gestion des utilisateurs, contenus éducatifs et thèmes depuis un tableau de bord central.',
    color: '#40E0D0',
    gradient: 'from-[#40E0D0]/20 to-[#40E0D0]/5',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection: React.FC = () => {
  return (
    <section id="fonctionnalites" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#f8fbff] to-white" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#66BB6A]/10 text-[#66BB6A] text-sm font-bold mb-4">
            Fonctionnalités
          </span>
          <h2 className="font-fredoka text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333] mb-4">
            Tout pour un apprentissage{' '}
            <span className="gradient-text">réussi</span>
          </h2>
          <p className="text-[#666] text-base sm:text-lg max-w-2xl mx-auto">
            Une plateforme complète qui réunit enfants, parents, éducateurs et administrateurs autour d&apos;une expérience d&apos;apprentissage unique.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${feature.gradient} border border-white shadow-lg hover:shadow-2xl transition-shadow cursor-default overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle, ${feature.color}20 0%, transparent 70%)` }}
              />
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-sm"
                style={{ backgroundColor: `${feature.color}25` }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="font-fredoka text-xl font-bold text-[#333] mb-2">{feature.title}</h3>
              <p className="text-[#666] text-sm leading-relaxed">{feature.description}</p>
              <motion.div
                className="mt-4 h-1 rounded-full"
                style={{ backgroundColor: feature.color }}
                initial={{ width: 0 }}
                whileInView={{ width: '40px' }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
