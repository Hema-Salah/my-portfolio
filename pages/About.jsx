import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = {
    "Programming": ["Python", "JavaScript", "HTML", "CSS", "React", "VB", "C++"],
    "Cyber Security": ["Kali Linux", "Ethical Hacking", "Networking", "Security Tools"],
    "Tools & Platforms": ["GitHub", "VS Code", "Figma", "Linux", "Windows"]
  };

  const hobbies = [
    { name: "Football", icon: "⚽" },
    { name: "Graphic Design", icon: "🎨" },
    { name: "Coding", icon: "💻" },
    { name: "Cyber Security Research", icon: "🔒" }
  ];

  return (
    <div className="min-h-screen py-20 px-4 pt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-cyber-blue mb-4">About Me</h1>
          <div className="w-24 h-1 bg-cyber-green mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-cyber-green mb-6">Who Am I?</h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                I am a 19-year-old student at <span className="text-cyber-blue">MET (Misr Higher Institute for Science and Technology)</span>, 
                specializing in <span className="text-cyber-green">Cyber Security</span>.
              </p>
              <p>
                Passionate about coding, design, and building secure systems. I love exploring new technologies 
                and creating solutions that make a difference.
              </p>
              <p>
                My journey in tech started with curiosity about how things work, and it has evolved into a passion 
                for creating secure, efficient, and user-friendly applications.
              </p>
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-effect rounded-lg p-8 cyber-border"
          >
            <h3 className="text-2xl font-bold text-cyber-blue mb-6">Skills & Technologies</h3>
            <div className="space-y-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h4 className="text-cyber-green font-bold mb-3 text-lg">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, index) => (
                      <motion.span 
                        key={index}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                        className="bg-black text-cyber-blue px-3 py-2 rounded text-sm cyber-border"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Hobbies Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-cyber-blue mb-8">Hobbies & Interests</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {hobbies.map((hobby, index) => (
              <motion.div
                key={hobby.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center glass-effect p-6 rounded-lg cyber-border"
              >
                <div className="text-4xl mb-3">{hobby.icon}</div>
                <span className="text-cyber-green font-medium">{hobby.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;