import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { value: '98%', label: 'Satisfaction client' },
    { value: '+120', label: 'Projets livrés' },
    { value: '+45%', label: 'Taux de conversion' },
  ];

  return (
    <section id="à-propos" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <motion.div 
        className="absolute top-0 right-0 w-2/3 h-full opacity-5 z-0"
        style={{ 
          background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            className="w-full lg:w-1/2"
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <motion.div 
                className="absolute -top-5 -left-5 w-24 h-24 md:w-32 md:h-32 rounded-lg bg-primary/20"
                animate={{ 
                  rotate: [0, 10, 0, -10, 0],
                  scale: [1, 1.05, 1, 1.05, 1]
                }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <motion.div 
                className="absolute -bottom-5 -right-5 w-24 h-24 md:w-32 md:h-32 rounded-full bg-secondary/20"
                animate={{ 
                  rotate: [0, -10, 0, 10, 0],
                  scale: [1, 1.05, 1, 1.05, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, delay: 0.5 }}
              />
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                  alt="Notre équipe au travail"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="w-full lg:w-1/2"
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-text">Notre Mission</span> : Booster Votre Présence En Ligne
            </h2>

            <p className="text-gray-700 mb-6 text-lg">
              Nous sommes une équipe de designers et développeurs passionnés par la création de landing pages qui non seulement captent l'attention, mais convertissent les visiteurs en clients.
            </p>

            <p className="text-gray-700 mb-8">
              Notre approche combine esthétique moderne et principes éprouvés de marketing digital pour vous offrir une solution clé en main qui vous démarque de la concurrence et maximise votre retour sur investissement.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
                >
                  <motion.div 
                    className="text-3xl md:text-4xl font-bold gradient-text"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : { scale: 0 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 200,
                      delay: 0.6 + (index * 0.1) 
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
            
            <motion.button
              className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-full transition-all hover:shadow-lg inline-flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir notre processus
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
