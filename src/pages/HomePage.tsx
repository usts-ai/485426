import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturesSection from '../components/FeaturesSection';
import InterfacesSection from '../components/InterfacesSection';
import GamificationSection from '../components/GamificationSection';
import ProgressSection from '../components/ProgressSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <FeaturesSection />
        <InterfacesSection />
        <GamificationSection />
        <ProgressSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
