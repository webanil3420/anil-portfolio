import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { portfolioData } from '../data/portfolioData';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';
import profileImg from '../assets/profile.png';
import resumePdf from '../assets/Anil_Resume.pdf';

const Hero = () => {
  const { personal } = portfolioData;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-blob"></div>
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-secondary/20 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-orbitron tracking-[0.2em] mb-4 text-sm md:text-base"
          >
            WELCOME TO MY PORTFOLIO
          </motion.p>
          <motion.h1 
            className="text-4xl md:text-7xl font-bold font-orbitron mb-4 leading-tight"
          >
            I'm <span className="text-gradient neon-text">{personal.name}</span>
          </motion.h1>
          
          <div className="text-xl md:text-3xl font-semibold mb-6 h-[40px]">
            <span className="text-text-80">A </span>
            <span className="text-primary">
              <Typewriter
                words={personal.typingEffect}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-text-60 max-w-lg mb-8 leading-relaxed text-lg"
          >
            {personal.intro}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a 
              href={resumePdf}
              download="Anil_Resume.pdf"
              className="px-8 py-3 bg-primary text-dark font-bold rounded-lg hover:bg-white transition-all duration-300 flex items-center gap-2 neon-glow hover:scale-105 active:scale-95 cursor-pointer"
            >
              <FaDownload /> Download CV
            </a>
            <div className="flex items-center gap-4">
              <a href={personal.social.github} target="_blank" rel="noopener noreferrer" className="p-3 glass-card rounded-full text-text-main hover:text-primary transition-all duration-300 hover:scale-110">
                <FaGithub size={24} />
              </a>
              <a href={personal.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 glass-card rounded-full text-text-main hover:text-primary transition-all duration-300 hover:scale-110">
                <FaLinkedin size={24} />
              </a>
            </div>
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative hidden md:flex justify-center"
        >
          <div className="relative w-[400px] h-[400px]">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse blur-3xl"></div>
            <motion.div 
              animate={{ 
                rotate: [0, 360],
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-full"
            ></motion.div>
            <motion.div 
              animate={{ 
                rotate: [360, 0],
              }}
              transition={{ 
                duration: 15, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute inset-10 border-2 border-dashed border-secondary/30 rounded-full"
            ></motion.div>
            
            <div className="absolute inset-16 glass-card rounded-full flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src={profileImg} 
                alt="Anil Patidar" 
                className="w-full h-full object-cover scale-110"
              />
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] tracking-[0.3em] font-orbitron">SCROLL</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
