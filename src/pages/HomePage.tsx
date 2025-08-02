import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import Hero from '../components/layout/Hero';
import Features from '../components/layout/Features';
import About from '../components/layout/About';
import Testimonials from '../components/layout/Testimonials';
import Contact from '../components/layout/Contact';
import Footer from '../components/layout/Footer';

const HomePage: React.FC = () => {
  // Effet pour le défilement fluide
  useEffect(() => {
    // Fonction pour assurer un défilement fluide lors du clic sur les liens d'ancrage
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target && target.tagName === 'A' && target.href.includes('#')) {
        const hash = target.hash;
        if (hash) {
          const element = document.querySelector(hash);
          if (element) {
            e.preventDefault();
            window.scrollTo({
              top: element.getBoundingClientRect().top + window.scrollY - 100,
              behavior: 'smooth'
            });
          }
        }
      }
    };

    // Ajouter l'écouteur d'événements pour la capture de clics
    document.addEventListener('click', handleAnchorClick);
    
    // Nettoyer l'écouteur d'événements lors du démontage
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
