import React from 'react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#66BB6A] via-[#87CEFA] to-[#FFD700]" />
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1200&h=600&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center' }}
          />

          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />

          <div className="relative z-10 px-6 sm:px-12 py-16 sm:py-20 text-center">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="text-5xl sm:text-6xl mb-6"
            >
              🚀
            </motion.div>
            <h2 className="font-fredoka text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Prêt à lancer l&apos;aventure ?
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-xl mx-auto mb-8">
              Rejoignez des milliers de familles et d&apos;écoles qui font confiance à EduQuest pour rendre l&apos;apprentissage extraordinaire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 15px 40px rgba(0,0,0,0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 font-fredoka font-bold text-[#66BB6A] text-lg rounded-2xl bg-white shadow-xl"
              >
                Télécharger l&apos;app
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 font-fredoka font-bold text-white text-lg rounded-2xl border-2 border-white/50 hover:bg-white/10 transition-colors"
              >
                Contacter l&apos;équipe
              </motion.button>
            </div>

            <div className="flex items-center justify-center gap-6 mt-10">
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <span className="text-2xl">📱</span>
                <span className="font-semibold">iOS & Android</span>
              </div>
              <div className="w-px h-6 bg-white/30" />
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <span className="text-2xl">🆓</span>
                <span className="font-semibold">Gratuit pour commencer</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
