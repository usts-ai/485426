import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PhoneMockup from './PhoneMockup';

const words = ['ludique', 'interactif', 'magique', 'amusant'];

const Hero: React.FC = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-[#e8f4fd] via-white to-[#f0fdf0]" />

      <motion.div style={{ y: y1 }} className="absolute top-20 left-[5%] w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-[#87CEFA]/30 blur-sm animate-float" />
      <motion.div style={{ y: y2 }} className="absolute top-40 right-[10%] w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#66BB6A]/30 blur-sm animate-float-delayed" />
      <motion.div style={{ y: y1 }} className="absolute bottom-32 left-[15%] w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#FFD700]/30 blur-sm animate-float" />
      <motion.div style={{ y: y2 }} className="absolute bottom-20 right-[20%] w-24 h-24 sm:w-40 sm:h-40 rounded-full bg-[#87CEFA]/20 blur-md" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div style={{ opacity }} className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm mb-6 border border-[#87CEFA]/30"
            >
              <span className="w-2 h-2 rounded-full bg-[#66BB6A] animate-pulse" />
              <span className="text-sm font-semibold text-[#333]">Application éducative gamifiée</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-fredoka text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#333] leading-tight mb-6"
            >
              Apprendre devient{' '}
              <span className="relative inline-block min-w-[180px] sm:min-w-[220px]">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 20, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="gradient-text inline-block"
                >
                  {words[wordIndex]}
                </motion.span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#666] max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              EduQuest transforme chaque leçon en aventure. Récompenses, défis et jeux interactifs motivent les enfants tandis que parents et éducateurs suivent les progrès en temps réel.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 15px 40px rgba(102,187,106,0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 font-fredoka font-bold text-white text-lg rounded-2xl bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] shadow-xl"
              >
                Commencer l&apos;aventure
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 font-fredoka font-bold text-[#333] text-lg rounded-2xl bg-white border-2 border-[#87CEFA] shadow-lg flex items-center justify-center gap-2"
              >
                <span className="w-8 h-8 rounded-full bg-[#FFD700]/20 flex items-center justify-center text-sm">▶</span>
                Voir la démo
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 mt-10 justify-center lg:justify-start"
            >
              <div className="flex -space-x-3">
                {[
                  'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=80&h=80&fit=crop&crop=faces',
                  'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=80&h=80&fit=crop&crop=faces',
                  'https://images.unsplash.com/photo-1503676260728-1c00da094a0e?w=80&h=80&fit=crop&crop=faces',
                ].map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow"
                    style={{ zIndex: 3 - i }}
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="text-[#FFD700] text-sm">★</span>
                  ))}
                </div>
                <p className="text-sm text-[#666] font-semibold">+12 000 familles nous font confiance</p>
              </div>
            </motion.div>
          </motion.div>

          <div className="relative flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-8 h-12 rounded-full border-2 border-[#87CEFA]/50 flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-3 bg-[#66BB6A] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
