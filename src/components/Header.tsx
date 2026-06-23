import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Interfaces', href: '#interfaces' },
  { label: 'Progression', href: '#progression' },
  { label: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <motion.a
          href="#accueil"
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#87CEFA] via-[#66BB6A] to-[#FFD700] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
            <span className="font-fredoka text-white text-lg font-bold">E</span>
          </div>
          <span className="font-fredoka text-xl sm:text-2xl font-bold text-[#333]">
            Edu<span className="text-[#66BB6A]">Quest</span>
          </span>
        </motion.a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm font-semibold text-[#333] rounded-full group"
              whileHover={{ y: -2 }}
            >
              <span className="relative z-10">{link.label}</span>
              <motion.span
                className="absolute inset-0 rounded-full bg-[#87CEFA]/20 opacity-0 group-hover:opacity-100 transition-opacity"
                layoutId="nav-hover"
              />
            </motion.a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 text-sm font-bold text-[#333] rounded-full border-2 border-[#87CEFA] hover:bg-[#87CEFA]/10 transition-colors"
          >
            Connexion
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(102,187,106,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 text-sm font-bold text-white rounded-full bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] shadow-lg"
          >
            Essayer gratuitement
          </motion.button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white/80 shadow"
          aria-label="Menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-5 h-0.5 bg-[#333] rounded block"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-5 h-0.5 bg-[#333] rounded block"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-5 h-0.5 bg-[#333] rounded block"
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/50 mt-3 overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-base font-semibold text-[#333] rounded-xl hover:bg-[#87CEFA]/20 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-[#87CEFA]/30">
                <button className="w-full py-3 font-bold text-[#333] rounded-xl border-2 border-[#87CEFA]">
                  Connexion
                </button>
                <button className="w-full py-3 font-bold text-white rounded-xl bg-gradient-to-r from-[#66BB6A] to-[#87CEFA]">
                  Essayer gratuitement
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
