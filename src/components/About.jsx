import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import profileImg from '../assets/profile.png';

const About = () => {
  const { personal } = portfolioData;

  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-10 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-orbitron text-center mb-4"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square glass-card rounded-2xl p-4 relative z-10 overflow-hidden">
              <img 
                src={profileImg} 
                alt="Anil Patidar" 
                className="w-full h-full object-cover rounded-xl scale-110 hover:scale-100 transition-transform duration-500"
              />
            </div>
            {/* Decorative boxes */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-primary rounded-tl-3xl z-0"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-secondary rounded-br-3xl z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-6 font-orbitron">I'm a Developer based in {personal.location}</h3>
            <p className="text-text-70 text-lg leading-relaxed mb-8">
              {personal.intro}
            </p>
            
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="glass-card p-4 md:p-6 rounded-xl hover:translate-y-[-5px] transition-transform">
                <h4 className="text-primary font-bold text-2xl md:text-3xl mb-1">02+</h4>
                <p className="text-text-50 text-xs md:text-sm uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="glass-card p-4 md:p-6 rounded-xl hover:translate-y-[-5px] transition-transform">
                <h4 className="text-primary font-bold text-2xl md:text-3xl mb-1">20+</h4>
                <p className="text-text-50 text-xs md:text-sm uppercase tracking-wider">Projects Done</p>
              </div>
              <div className="glass-card p-4 md:p-6 rounded-xl hover:translate-y-[-5px] transition-transform">
                <h4 className="text-primary font-bold text-2xl md:text-3xl mb-1">15+</h4>
                <p className="text-text-50 text-xs md:text-sm uppercase tracking-wider">Happy Clients</p>
              </div>
              <div className="glass-card p-4 md:p-6 rounded-xl hover:translate-y-[-5px] transition-transform">
                <h4 className="text-primary font-bold text-2xl md:text-3xl mb-1">05+</h4>
                <p className="text-text-50 text-xs md:text-sm uppercase tracking-wider">Certifications</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
