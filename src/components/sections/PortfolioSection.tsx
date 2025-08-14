import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'corporate', label: 'Corporate' },
    { id: 'blog', label: 'Blog' },
  ];
  
  const projects = [
    {
      id: 1,
      title: 'Site vitrine Luxéo Mobilier',
      category: 'corporate',
      image: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=1260',
      tags: ['WordPress', 'Elementor', 'SEO'],
    },
    {
      id: 2,
      title: 'E-shop Bio Naturel',
      category: 'ecommerce',
      image: 'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=1260',
      tags: ['WooCommerce', 'Stripe', 'Optimisation'],
    },
    {
      id: 3,
      title: 'Magazine Tech Innovate',
      category: 'blog',
      image: 'https://images.pexels.com/photos/34140/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260',
      tags: ['WordPress', 'Contenu', 'Monétisation'],
    },
    {
      id: 4,
      title: 'Boutique Mode Élégance',
      category: 'ecommerce',
      image: 'https://images.pexels.com/photos/6069552/pexels-photo-6069552.jpeg?auto=compress&cs=tinysrgb&w=1260',
      tags: ['WooCommerce', 'UI/UX', 'Personnalisation'],
    },
    {
      id: 5,
      title: 'Cabinet Conseil Strateo',
      category: 'corporate',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260',
      tags: ['WordPress', 'Vitesse', 'Responsive'],
    },
    {
      id: 6,
      title: 'Blog Culinaire Saveurs',
      category: 'blog',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260',
      tags: ['WordPress', 'Yoast SEO', 'Recipe Plugin'],
    },
  ];
  
  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: "spring" as const, 
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section className="py-20 bg-white" id="portfolio">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-sm uppercase font-bold text-blue-600 tracking-wider mb-2">Nos réalisations</h2>
          <h3 className="text-4xl font-bold mb-4">Découvrez notre portfolio</h3>
          <p className="text-gray-600 text-lg">
            Explorez nos dernières créations de sites WordPress pour différents secteurs d'activité.
          </p>
        </motion.div>
        
        {/* Filter Categories */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center mb-12 gap-2"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>
        
        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="group rounded-xl overflow-hidden shadow-lg bg-white border border-gray-100 hover:shadow-xl transition-all duration-500"
                >
                  <div className="relative overflow-hidden">
                    {/* Project image with zoom effect */}
                    <div className="h-60 overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    
                    {/* Overlay with project info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h4 className="text-xl font-bold text-white mb-2">
                        {project.title}
                      </h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.tags.map((tag, i) => (
                          <span 
                            key={i}
                            className="bg-white/30 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-4 bg-white text-blue-600 px-4 py-2 rounded-md text-sm font-medium inline-flex items-center"
                      >
                        <span>Voir le projet</span>
                        <svg 
                          className="w-4 h-4 ml-2" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24" 
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M14 5l7 7m0 0l-7 7m7-7H3" 
                          />
                        </svg>
                      </motion.button>
                    </div>
                  </div>
                  
                  {/* Card content (visible on mobile) */}
                  <div className="p-6 md:hidden">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.tags.map((tag, i) => (
                        <span 
                          key={i}
                          className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button className="mt-4 text-blue-600 font-medium inline-flex items-center">
                      <span>Voir le projet</span>
                      <svg 
                        className="w-4 h-4 ml-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M14 5l7 7m0 0l-7 7m7-7H3" 
                        />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
        
        {/* View more button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-medium inline-flex items-center transition-colors duration-300"
          >
            <span>Voir plus de projets</span>
            <svg 
              className="w-5 h-5 ml-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 5l7 7-7 7" 
              />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
