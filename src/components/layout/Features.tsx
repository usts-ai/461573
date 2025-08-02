import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div 
      ref={ref}
      className="bg-white rounded-2xl p-6 md:p-8 card-shadow hover-scale"
      initial={{ y: 50, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
      transition={{ duration: 0.6, delay: delay * 0.2 }}
    >
      <div className="w-16 h-16 bg-primary/10 rounded-2xl mb-6 flex items-center justify-center text-primary">
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="text-xl md:text-2xl font-semibold mb-4">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const Features: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: "✨",
      title: "Design Captivant",
      description: "Une conception visuelle moderne et attrayante qui reflète l'identité de votre marque et capte l'attention des visiteurs."
    },
    {
      icon: "📱",
      title: "100% Responsive",
      description: "Une expérience utilisateur optimale sur tous les appareils, des smartphones aux ordinateurs de bureau."
    },
    {
      icon: "🚀",
      title: "Performance Optimisée",
      description: "Temps de chargement rapide et optimisation pour les moteurs de recherche afin d'améliorer le classement SEO."
    },
    {
      icon: "🔄",
      title: "Conversion Maximale",
      description: "Structure et éléments conçus pour guider les visiteurs vers l'action souhaitée et maximiser vos taux de conversion."
    },
    {
      icon: "📊",
      title: "Suivi Analytique",
      description: "Intégration d'outils de suivi pour mesurer les performances et optimiser en fonction des données réelles."
    },
    {
      icon: "🔒",
      title: "Sécurité Intégrée",
      description: "Protection des données et conformité aux normes actuelles de sécurité pour inspirer confiance à vos visiteurs."
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Des Fonctionnalités <span className="gradient-text">Remarquables</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Notre approche de création de landing pages combine design élégant et stratégies de conversion éprouvées
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index} 
              icon={feature.icon} 
              title={feature.title} 
              description={feature.description}
              delay={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
