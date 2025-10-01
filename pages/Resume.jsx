import React from 'react';
import { motion } from 'framer-motion';

const Resume = () => {
  const experiences = [
    {
      title: "Cyber Security Student",
      company: "MET Institute",
      period: "2023 - Present",
      description: "Specializing in network security, ethical hacking, and secure software development."
    },
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2022 - Present",
      description: "Building responsive web applications and working on personal projects to enhance skills."
    }
  ];

  const education = [
    {
      degree: "Bachelor in Computer Science",
      school: "Misr Higher Institute for Science and Technology (MET)",
      year: "2023 - Present"
    }
  ];

  const certifications = [
    "Ethical Hacking Fundamentals",
    "Network Security Basics",
    "React Development",
    "Python Programming"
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
          <h1 className="text-4xl md:text-6xl font-bold text-cyber-blue mb-4">Resume</h1>
          <div className="w-24 h-1 bg-cyber-green mx-auto mb-8"></div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block mb-8"
          >
            <a
              href="https://drive.google.com/file/d/1jJmP_xhM6qR1q4Wto_90BSEdGuFPdmnf/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyber-green text-black font-bold py-4 px-8 rounded-lg text-lg cyber-glow hover:bg-cyber-blue transition-colors duration-300 inline-block"
            >
              Download My Resume
            </a>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-cyber-green mb-8">Experience</h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="glass-effect p-6 rounded-lg cyber-border"
                >
                  <h3 className="text-xl font-bold text-cyber-blue mb-2">{exp.title}</h3>
                  <p className="text-cyber-green font-medium mb-2">{exp.company} | {exp.period}</p>
                  <p className="text-gray-300">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Education */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-cyber-green mb-8">Education</h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="glass-effect p-6 rounded-lg cyber-border"
                  >
                    <h3 className="text-xl font-bold text-cyber-blue mb-2">{edu.degree}</h3>
                    <p className="text-cyber-green font-medium">{edu.school}</p>
                    <p className="text-gray-300">{edu.year}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-3xl font-bold text-cyber-green mb-8">Certifications & Skills</h2>
              <div className="grid gap-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="flex items-center space-x-3 glass-effect p-4 rounded-lg cyber-border"
                  >
                    <div className="w-3 h-3 bg-cyber-green rounded-full"></div>
                    <span className="text-gray-300">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Resume;