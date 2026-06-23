import React from 'react';
import { motion } from 'framer-motion';

const lessons = [
  { emoji: '🔤', title: 'Alphabet', progress: 85, color: '#87CEFA' },
  { emoji: '🔢', title: 'Maths', progress: 62, color: '#66BB6A' },
  { emoji: '🌍', title: 'Sciences', progress: 45, color: '#FFD700' },
];

const PhoneMockup: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateY: -15 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative mx-auto"
      style={{ perspective: '1000px' }}
    >
      <div className="absolute -inset-8 bg-gradient-to-r from-[#87CEFA]/30 via-[#66BB6A]/30 to-[#FFD700]/30 rounded-[3rem] blur-2xl animate-pulse-glow" />

      <div className="relative w-[260px] sm:w-[280px] mx-auto">
        <div className="bg-[#1a1a2e] rounded-[2.5rem] p-3 shadow-2xl border-4 border-[#2a2a4a]">
          <div className="bg-[#0f3460] rounded-[2rem] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-2 bg-[#16213e]">
              <span className="text-white/80 text-xs font-semibold">9:41</span>
              <div className="w-20 h-5 bg-black rounded-full" />
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-white/60" />
                <div className="w-3 h-3 rounded-full bg-white/60" />
              </div>
            </div>

            <div className="p-4 space-y-3 min-h-[420px] bg-gradient-to-b from-[#e8f4fd] to-[#f0fdf0]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#666] font-semibold">Bonjour,</p>
                  <p className="font-fredoka text-lg font-bold text-[#333]">Lucas ! 👋</p>
                </div>
                <div className="flex items-center gap-1 bg-[#FFD700]/20 px-2 py-1 rounded-full">
                  <span className="text-sm">🔥</span>
                  <span className="text-xs font-bold text-[#e6a800]">12</span>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="flex-1 bg-white rounded-2xl p-3 shadow-sm text-center">
                  <p className="text-2xl font-fredoka font-bold text-[#66BB6A]">1 250</p>
                  <p className="text-[10px] text-[#888] font-semibold">XP Total</p>
                </div>
                <div className="flex-1 bg-white rounded-2xl p-3 shadow-sm text-center">
                  <p className="text-2xl font-fredoka font-bold text-[#87CEFA]">Niv. 8</p>
                  <p className="text-[10px] text-[#888] font-semibold">Explorateur</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] rounded-2xl p-3 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">⭐</span>
                  <p className="font-fredoka text-sm font-bold">Défi du jour</p>
                </div>
                <p className="text-xs opacity-90">Complète 3 leçons pour gagner 50 XP bonus !</p>
                <div className="mt-2 h-2 bg-white/30 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '66%' }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="h-full bg-[#FFD700] rounded-full"
                  />
                </div>
              </div>

              <p className="font-fredoka text-sm font-bold text-[#333]">Mes leçons</p>
              {lessons.map((lesson, i) => (
                <motion.div
                  key={lesson.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.15 }}
                  className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${lesson.color}30` }}
                  >
                    {lesson.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-[#333]">{lesson.title}</p>
                    <div className="mt-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${lesson.progress}%` }}
                        transition={{ duration: 1, delay: 1.2 + i * 0.2 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: lesson.color }}
                      />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#888]">{lesson.progress}%</span>
                </motion.div>
              ))}

              <div className="flex justify-around pt-2 border-t border-gray-200">
                {['🏠', '📚', '🏆', '👤'].map((icon, i) => (
                  <motion.span
                    key={icon}
                    animate={i === 1 ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={`text-lg ${i === 1 ? 'opacity-100' : 'opacity-40'}`}
                  >
                    {icon}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PhoneMockup;
