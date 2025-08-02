import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const testimonials = [
  {
    id: 1,
    name: 'Émilie Dupont',
    role: 'Directrice Marketing, TechSolutions',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    content: 'Notre landing page a complètement transformé notre stratégie d'acquisition. Le taux de conversion a augmenté de 40% dès le premier mois !',
    rating: 5
  },
  {
    id: 2,
    name: 'Thomas Moreau',
    role: 'Fondateur, StartupVision',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    content: 'La qualité du design et la structure optimisée pour la conversion ont dépassé nos attentes. Un investissement qui a rapidement porté ses fruits.',
    rating: 5
  },
  {
    id: 3,
    name: 'Sophia Laurent',
    role: 'CEO, EcoHabitat',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    content: 'Le processus a été simple du début à la fin, et le résultat est remarquable. Notre nouvelle landing page communique parfaitement nos valeurs.',
    rating: 4
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 300 : -300,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 300 : -300,
        opacity: 0
      };
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg 
        key={i} 
        xmlns="http://www.w3.org/2000/svg" 
        className={`h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`} 
        viewBox="0 0 20 20" 
        fill="currentColor"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section id="témoignages" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ce Que <span className="gradient-text">Nos Clients</span> Disent
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Découvrez comment nos landing pages ont transformé la stratégie digitale de nos clients
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonials slider */}
          <div className="relative h-[400px] md:h-[320px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 }
                }}
                className="absolute w-full h-full"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 h-full">
                  <div className="flex flex-col md:flex-row gap-6 h-full">
                    <div className="md:w-1/3 flex flex-col items-center md:items-start">
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-4 border-4 border-primary/20">
                        <img 
                          src={testimonials[currentIndex].image}
                          alt={testimonials[currentIndex].name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-xl font-semibold">{testimonials[currentIndex].name}</h3>
                      <p className="text-gray-600 mb-2">{testimonials[currentIndex].role}</p>
                      <div className="flex mb-4">
                        {renderStars(testimonials[currentIndex].rating)}
                      </div>
                    </div>
                    <div className="md:w-2/3 flex flex-col justify-center">
                      <svg className="text-primary h-12 w-12 mb-4 opacity-20" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 32 32">
                        <path d="M10 8v8H6c0 4.4 3.6 8 8 8h2v-8h-2c0-4.4-3.6-8-8-8h4zm12 0v8h-4c0 4.4 3.6 8 8 8h2v-8h-2c0-4.4-3.6-8-8-8h4z" />
                      </svg>
                      <p className="text-lg md:text-xl italic text-gray-700 mb-4">
                        "{testimonials[currentIndex].content}"
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between items-center px-4">
            <motion.button 
              className="bg-white/80 hover:bg-white text-primary w-10 h-10 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm"
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button 
              className="bg-white/80 hover:bg-white text-primary w-10 h-10 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm"
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          {/* Dots indicators */}
          <div className="flex justify-center mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`mx-1 w-3 h-3 rounded-full ${
                  index === currentIndex ? 'bg-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
