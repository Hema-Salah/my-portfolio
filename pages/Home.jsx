import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-cyber-gray to-black pt-16">
      <div className="text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 text-cyber-blue animate-glow"
            animate={{ 
              textShadow: [
                "0 0 5px #00f0ff, 0 0 10px #00f0ff",
                "0 0 10px #00ff88, 0 0 20px #00ff88",
                "0 0 5px #00f0ff, 0 0 10px #00f0ff"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            IBRAHIM SALAH
          </motion.h1>
          
          <motion.h2 
            className="text-2xl md:text-4xl text-cyber-green mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Cyber Security Student & Web Developer
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Exploring Cyber Security, Building Modern Web Apps.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <Link to="/projects">
              <motion.button
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 0 20px #00ff88"
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-cyber-green text-black font-bold py-4 px-8 rounded-lg text-lg cyber-glow hover:bg-cyber-blue transition-colors duration-300"
              >
                View My Work
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ 
              x: [0, 100, 0],
              y: [0, -100, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-4 h-4 bg-cyber-blue rounded-full opacity-20"
          />
          <motion.div
            animate={{ 
              x: [0, -150, 0],
              y: [0, 150, 0],
              rotate: [0, -180, -360]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-cyber-green rounded-full opacity-20"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;