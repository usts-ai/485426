import React from 'react';
import { motion } from 'framer-motion';

const weeklyData = [
  { day: 'Lun', value: 65, label: 'L' },
  { day: 'Mar', value: 80, label: 'M' },
  { day: 'Mer', value: 45, label: 'M' },
  { day: 'Jeu', value: 90, label: 'J' },
  { day: 'Ven', value: 75, label: 'V' },
  { day: 'Sam', value: 55, label: 'S' },
  { day: 'Dim', value: 40, label: 'D' },
];

const skills = [
  { name: 'Lecture', percent: 78, color: '#87CEFA' },
  { name: 'Mathématiques', percent: 65, color: '#66BB6A' },
  { name: 'Sciences', percent: 52, color: '#FFD700' },
  { name: 'Créativité', percent: 88, color: '#9C88FF' },
];

const ProgressSection: React.FC = () => {
  return (
    <section id="progression" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#1a2a4a]" />
      <div className="absolute inset-0 opacity-30"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #87CEFA30 0%, transparent 50%), radial-gradient(circle at 80% 50%, #66BB6A30 0%, transparent 50%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#87CEFA] text-sm font-bold mb-4">
            Tableau de bord
          </span>
          <h2 className="font-fredoka text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Suivez chaque <span className="text-[#FFD700]">progrès</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto">
            Des graphiques interactifs et des indicateurs visuels pour parents et éducateurs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-fredoka text-xl font-bold text-[#333]">Activité hebdomadaire</h3>
              <span className="text-xs font-bold text-[#66BB6A] bg-[#66BB6A]/10 px-3 py-1 rounded-full">+23% cette semaine</span>
            </div>
            <div className="flex items-end justify-between gap-2 h-48 sm:h-56">
              {weeklyData.map((item, i) => (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${item.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                    className="w-full max-w-[40px] rounded-t-xl bg-gradient-to-t from-[#66BB6A] to-[#87CEFA] relative group cursor-pointer"
                  >
                    <motion.span
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-bold text-[#333] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                    >
                      {item.value}%
                    </motion.span>
                  </motion.div>
                  <span className="text-xs font-bold text-[#888]">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-fredoka text-xl font-bold text-[#333] mb-6">Compétences acquises</h3>
            <div className="space-y-5">
              {skills.map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-bold text-[#333]">{skill.name}</span>
                    <span className="text-sm font-bold" style={{ color: skill.color }}>{skill.percent}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.15, ease: 'easeOut' }}
                      className="h-full rounded-full relative"
                      style={{ backgroundColor: skill.color }}
                    >
                      <motion.div
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { value: '12 450', label: 'Élèves actifs', icon: '🎓', color: '#87CEFA' },
              { value: '98%', label: 'Satisfaction', icon: '⭐', color: '#FFD700' },
              { value: '2.5M', label: 'Leçons complétées', icon: '📚', color: '#66BB6A' },
              { value: '45min', label: 'Temps moyen/jour', icon: '⏱️', color: '#9C88FF' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="glass rounded-2xl p-5 text-center cursor-default"
              >
                <span className="text-2xl mb-2 block">{stat.icon}</span>
                <p className="font-fredoka text-2xl sm:text-3xl font-bold" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p className="text-xs text-[#666] font-semibold mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgressSection;
