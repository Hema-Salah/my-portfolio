import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For demo purposes - just show alert
    alert('Thank you for your message! I will get back to you soon. (This is a demo - no actual email was sent)');
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/ibrahim-salah',
      icon: '💻',
      color: 'hover:text-cyber-blue'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/ibrahim-salah',
      icon: '💼',
      color: 'hover:text-cyber-green'
    },
    {
      name: 'Email',
      url: 'mailto:ibrahim.salah@example.com',
      icon: '📧',
      color: 'hover:text-cyber-blue'
    }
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
          <h1 className="text-4xl md:text-6xl font-bold text-cyber-blue mb-4">Get In Touch</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to collaborate or have a question? Feel free to reach out!
          </p>
          <div className="w-24 h-1 bg-cyber-green mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-cyber-green font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg focus:outline-none focus:cyber-glow text-white transition-all duration-300"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-cyber-green font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg focus:outline-none focus:cyber-glow text-white transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-cyber-green font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg focus:outline-none focus:cyber-glow text-white transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or question..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px #00ff88"
                }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full bg-cyber-green text-black font-bold py-4 px-8 rounded-lg text-lg cyber-glow hover:bg-cyber-blue transition-colors duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-effect rounded-lg p-8 cyber-border h-fit"
          >
            <h3 className="text-2xl font-bold text-cyber-blue mb-6">Let's Connect</h3>
            <p className="text-gray-300 mb-8">
              I'm always interested in new opportunities, collaborations, or just chatting about tech and cyber security.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <span className="text-cyber-green">📧</span>
                <span className="text-gray-300">ibrahim.salah@example.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-cyber-green">🎓</span>
                <span className="text-gray-300">MET Institute - Cyber Security</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-cyber-green">📍</span>
                <span className="text-gray-300">Egypt</span>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-cyber-green font-bold mb-4">Follow Me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`text-2xl text-cyber-blue ${social.color} transition-colors duration-300`}
                    title={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;