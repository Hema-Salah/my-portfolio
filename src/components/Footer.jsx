import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/ibrahim-salah',
      icon: '💻'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/ibrahim-salah',
      icon: '💼'
    },
    {
      name: 'Email',
      url: 'mailto:ibrahim.salah@example.com',
      icon: '📧'
    }
  ];

  return (
    <footer className="bg-cyber-gray border-t border-cyber-blue">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center md:text-left mb-4 md:mb-0"
          >
            <p className="text-gray-300">
              © 2025 Ibrahim Salah Abdelmonem. All rights reserved.
            </p>
          </motion.div>

          {/* Social Links */}
          <div className="flex space-x-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ 
                  scale: 1.2,
                  color: '#00ff88'
                }}
                transition={{ delay: index * 0.1 }}
                className="text-cyber-blue hover:text-cyber-green transition-colors duration-300 text-xl"
                title={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;