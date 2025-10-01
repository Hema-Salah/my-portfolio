import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.05,
        y: -10
      }}
      whileTap={{ scale: 0.95 }}
      className="bg-cyber-gray rounded-lg overflow-hidden cyber-border hover:cyber-glow transition-all duration-300"
    >
      <div className="relative overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-cyber-blue text-black text-xs px-2 py-1 rounded">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-cyber-green mb-2">{project.title}</h3>
        <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span 
              key={index}
              className="text-xs bg-black text-cyber-blue px-2 py-1 rounded cyber-border"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex space-x-4">
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-transparent cyber-border text-cyber-blue py-2 px-4 rounded hover:bg-cyber-blue hover:text-black transition-colors duration-300"
          >
            Code
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-cyber-green text-black py-2 px-4 rounded hover:bg-cyber-blue transition-colors duration-300"
          >
            Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;