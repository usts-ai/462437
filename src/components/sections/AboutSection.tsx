import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AboutSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
  
  const stats = [
    { value: 5, suffix: '+', text: 'années d\'expertise' },
    { value: 120, suffix: '+', text: 'projets réalisés' },
    { value: 98, suffix: '%', text: 'clients satisfaits' },
    { value: 24, suffix: '/7', text: 'support client' },
  ];

  // Counter animation
  const Counter = ({ value, suffix, text }: { value: number; suffix: string; text: string }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      if (!isInView) return;
      
      let start = 0;
      const duration = 2000;
      const step = Math.ceil(duration / value);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(Math.min(start, value));
        
        if (start >= value) {
          clearInterval(timer);
        }
      }, step);
      
      return () => clearInterval(timer);
    }, [isInView, value]);
    
    return (
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-bold text-blue-600">
          {count}{suffix}
        </div>
        <div className="text-gray-600 mt-2">{text}</div>
      </div>
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-gray-50" id="à-propos">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image with animated overlay */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* Main image */}
              <img
                src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260"
                alt="Notre équipe de marketing digital"
                className="w-full h-auto"
              />
              
              {/* Animated gradient overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-gradient-to-tr from-blue-600/40 to-purple-600/40"
              />
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full opacity-90 z-10"></div>
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-600 rounded-full opacity-20"></div>
            </div>
            
            {/* Floating card with testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              viewport={{ once: true }}
              className="absolute bottom-8 -right-10 bg-white p-4 rounded-xl shadow-xl max-w-xs"
            >
              <div className="flex items-center mb-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 italic">
                "Une équipe à l'écoute qui a su comprendre nos besoins et y répondre avec professionnalisme."
              </p>
              <div className="mt-2 text-xs font-medium text-gray-800">
                Marie Dupont, CEO chez TechSolutions
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right side - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-sm uppercase font-bold text-blue-600 tracking-wider mb-2"
            >
              À propos de nous
            </motion.h2>
            <motion.h3 
              variants={itemVariants}
              className="text-4xl font-bold mb-6"
            >
              L'agence qui transforme votre présence digitale
            </motion.h3>
            <motion.p 
              variants={itemVariants}
              className="text-gray-600 mb-6 text-lg"
            >
              Depuis 2018, notre équipe d'experts en marketing digital conçoit des sites WordPress qui combinent esthétique moderne et performance technique pour des résultats mesurables.
            </motion.p>
            <motion.p 
              variants={itemVariants}
              className="text-gray-600 mb-8 text-lg"
            >
              Notre approche personnalisée nous permet de créer des sites web parfaitement adaptés à votre identité de marque et optimisés pour convertir vos visiteurs en clients.
            </motion.p>
            
            {/* Stats section */}
            <div ref={ref} className="grid grid-cols-2 gap-6 mt-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                >
                  {isInView && (
                    <Counter value={stat.value} suffix={stat.suffix} text={stat.text} />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
