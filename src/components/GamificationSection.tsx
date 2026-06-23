import React from 'react';
import { motion } from 'framer-motion';

const badges = [
  { emoji: '🏆', name: 'Champion', xp: 500 },
  { emoji: '🔥', name: 'Série de feu', xp: 300 },
  { emoji: '⭐', name: 'Étoile montante', xp: 200 },
  { emoji: '🎯', name: 'Précision', xp: 150 },
  { emoji: '🚀', name: 'Explorateur', xp: 400 },
  { emoji: '💎', name: 'Diamant', xp: 1000 },
];

const levels = [
  { level: 1, title: 'Curieux', xp: 0 },
  { level: 5, title: 'Apprenti', xp: 500 },
  { level: 10, title: 'Explorateur', xp: 1500 },
  { level: 15, title: 'Expert', xp: 3000 },
  { level: 20, title: 'Maître', xp: 5000 },
];

const GamificationSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFD700]/10 text-[#c9a800] text-sm font-bold mb-4">
              Gamification
            </span>
            <h2 className="font-fredoka text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333] mb-4">
              Motivez avec des{' '}
              <span className="gradient-text">récompenses</span>
            </h2>
            <p className="text-[#666] text-base sm:text-lg mb-8 leading-relaxed">
              Inspiré par les meilleures applications comme Duolingo, notre système de points XP, badges et défis quotidiens transforme chaque leçon en aventure passionnante.
            </p>

            <div className="relative mb-8">
              <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '72%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#66BB6A] via-[#87CEFA] to-[#FFD700] relative"
                >
                  <motion.div
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  />
                </motion.div>
              </div>
              <div className="flex justify-between mt-3">
                {levels.map((lvl) => (
                  <div key={lvl.level} className="text-center">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mx-auto mb-1 ${
                      lvl.level <= 10 ? 'bg-gradient-to-br from-[#66BB6A] to-[#87CEFA] text-white shadow-lg' : 'bg-gray-100 text-[#888]'
                    }`}>
                      {lvl.level}
                    </div>
                    <p className="text-[10px] sm:text-xs font-bold text-[#666] hidden sm:block">{lvl.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {badges.slice(0, 4).map((badge, i) => (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#f8fbff] to-white px-4 py-2 rounded-2xl border border-[#87CEFA]/20 shadow-sm"
                >
                  <span className="text-xl">{badge.emoji}</span>
                  <div>
                    <p className="text-xs font-bold text-[#333]">{badge.name}</p>
                    <p className="text-[10px] text-[#66BB6A] font-semibold">+{badge.xp} XP</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-8 bg-gradient-to-r from-[#FFD700]/20 via-[#66BB6A]/20 to-[#87CEFA]/20 rounded-[3rem] blur-3xl" />
            <div className="relative grid grid-cols-3 gap-3 sm:gap-4">
              {badges.map((badge, i) => (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className={`aspect-square rounded-3xl flex flex-col items-center justify-center p-3 sm:p-4 shadow-lg cursor-default ${
                    i === 2 ? 'bg-gradient-to-br from-[#FFD700] to-[#FFA500] col-span-1 row-span-1' :
                    i === 5 ? 'bg-gradient-to-br from-[#9C88FF] to-[#667eea]' :
                    'bg-white border border-gray-100'
                  }`}
                >
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}
                    className="text-3xl sm:text-4xl mb-2"
                  >
                    {badge.emoji}
                  </motion.span>
                  <p className={`text-[10px] sm:text-xs font-bold text-center ${
                    i === 2 || i === 5 ? 'text-white' : 'text-[#333]'
                  }`}>
                    {badge.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GamificationSection;
