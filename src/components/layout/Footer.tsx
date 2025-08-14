import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { name: 'Facebook', icon: 'M20.9,2H3.1A1.1,1.1,0,0,0,2,3.1V20.9A1.1,1.1,0,0,0,3.1,22h9.58V14.25h-2.6v-3h2.6V9a3.64,3.64,0,0,1,3.88-4,20.26,20.26,0,0,1,2.33.12v2.7H17.3c-1.26,0-1.5.6-1.5,1.47v1.93h3l-.39,3H15.8V22h5.1A1.1,1.1,0,0,0,22,20.9V3.1A1.1,1.1,0,0,0,20.9,2Z' },
    { name: 'Twitter', icon: 'M22,5.8a8.49,8.49,0,0,1-2.36.64,4.13,4.13,0,0,0,1.81-2.27,8.21,8.21,0,0,1-2.61,1,4.1,4.1,0,0,0-7,3.74A11.64,11.64,0,0,1,3.39,4.62a4.16,4.16,0,0,0-.55,2.07A4.09,4.09,0,0,0,4.66,10.1,4.05,4.05,0,0,1,2.8,9.59v.05a4.1,4.1,0,0,0,3.3,4A3.93,3.93,0,0,1,5,13.81a4.11,4.11,0,0,0,3.83,2.84A8.22,8.22,0,0,1,3,18.34a11.57,11.57,0,0,0,6.29,1.85A11.59,11.59,0,0,0,20.94,8.46c0-.17,0-.35,0-.53A8.43,8.43,0,0,0,22,5.8Z' },
    { name: 'Instagram', icon: 'M12,7.5A4.5,4.5,0,1,0,16.5,12,4.49,4.49,0,0,0,12,7.5Zm0,7.43A2.92,2.92,0,1,1,14.93,12,2.93,2.93,0,0,1,12,14.93Zm5.75-7.61a1.05,1.05,0,1,1-1-1A1.05,1.05,0,0,1,17.75,7.32Zm3,1.06A5.2,5.2,0,0,0,19.33,4.6a5.22,5.22,0,0,0-3.77-1.41c-1.49-.08-5.94-.08-7.43,0A5.2,5.2,0,0,0,4.36,4.6,5.23,5.23,0,0,0,3,8.37c-.09,1.49-.09,5.95,0,7.43a5.22,5.22,0,0,0,1.41,3.77,5.23,5.23,0,0,0,3.77,1.42c1.49.08,5.94.08,7.43,0a5.2,5.2,0,0,0,3.77-1.42,5.23,5.23,0,0,0,1.41-3.77c.08-1.48.08-5.94,0-7.42Zm-1.92,9a2.65,2.65,0,0,1-1.49,1.49c-1,.41-3.46.32-4.6.32s-3.56.09-4.6-.32a2.65,2.65,0,0,1-1.49-1.49c-.41-1-.32-3.46-.32-4.6s-.09-3.57.32-4.6a2.65,2.65,0,0,1,1.49-1.49c1-.41,3.46-.32,4.6-.32s3.57-.09,4.6.32a2.65,2.65,0,0,1,1.49,1.49c.41,1,.32,3.46.32,4.6S19.24,16.33,18.83,17.38Z' },
    { name: 'LinkedIn', icon: 'M20.47,2H3.53A1.45,1.45,0,0,0,2.06,3.43V20.57A1.45,1.45,0,0,0,3.53,22H20.47a1.45,1.45,0,0,0,1.47-1.43V3.43A1.45,1.45,0,0,0,20.47,2ZM8.09,18.74h-3v-9h3ZM6.59,8.48A1.56,1.56,0,1,1,8.15,6.92,1.57,1.57,0,0,1,6.59,8.48ZM18.91,18.74h-3V13.91c0-1.38-.49-2.18-1.72-2.18A1.9,1.9,0,0,0,12.42,13a2.31,2.31,0,0,0-.12.83v4.89h-3s0-8.18,0-9h3V11A3.57,3.57,0,0,1,15.46,9.5c2.35,0,3.45,1.52,3.45,4.59Z' },
  ];
  
  const footerLinks = [
    { category: 'Services', links: ['Stratégie digitale', 'SEO & SEM', 'Réseaux sociaux', 'Création de contenu'] },
    { category: 'À propos', links: ['Notre équipe', 'Notre histoire', 'Nos valeurs', 'Carrières'] },
    { category: 'Ressources', links: ['Blog', 'Études de cas', 'Webinaires', 'FAQ'] },
    { category: 'Légal', links: ['Mentions légales', 'Politique de confidentialité', 'CGU', 'Cookies'] },
  ];

  return (
    <footer className="bg-gradient-to-r from-blue-800 to-purple-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-4">Marketing Pro</h2>
              <p className="text-gray-300 mb-6">
                Nous sommes une agence de marketing digital spécialisée dans la création de sites WordPress percutants et efficaces pour votre business.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    aria-label={social.name}
                    className="bg-white bg-opacity-10 p-2 rounded-full hover:bg-opacity-20 transition-all duration-300"
                    whileHover={{ 
                      scale: 1.1, 
                      backgroundColor: '#ffffff',
                      color: '#3b82f6' 
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg 
                      className="w-5 h-5" 
                      viewBox="0 0 24 24" 
                      fill="currentColor"
                    >
                      <path d={social.icon} />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* Links Columns */}
          {footerLinks.map((column, colIndex) => (
            <div key={column.category}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: colIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold mb-4">{column.category}</h3>
                <ul className="space-y-2">
                  {column.links.map((link, linkIndex) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center"
                        whileHover={{ x: 5 }}
                      >
                        <span className="w-0 overflow-hidden transition-all duration-300 group-hover:w-4">
                          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                        <span>{link}</span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
        
        <motion.div 
          className="border-t border-white border-opacity-20 mt-12 pt-8 text-center text-sm text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p>© {currentYear} Marketing Pro. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
