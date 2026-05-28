import React from 'react';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-dark-blue/50 border-t border-border-color">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div>
            <h2 className="text-3xl font-bold font-orbitron text-gradient mb-2">AP.</h2>
            <p className="text-text-40 text-sm italic">Building the future, one line of code at a time.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <Link to="home" smooth={true} duration={500} className="text-sm font-medium hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">Home</Link>
            <Link to="about" smooth={true} duration={500} className="text-sm font-medium hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">About</Link>
            <Link to="projects" smooth={true} duration={500} className="text-sm font-medium hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">Projects</Link>
            <Link to="contact" smooth={true} duration={500} className="text-sm font-medium hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">Contact</Link>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:text-primary transition-all duration-300 hover:scale-110">
              <FaGithub />
            </a>
            <a href="#" className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:text-primary transition-all duration-300 hover:scale-110">
              <FaLinkedin />
            </a>
            <a href="#" className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:text-primary transition-all duration-300 hover:scale-110">
              <FaInstagram />
            </a>
            <a href="#" className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:text-primary transition-all duration-300 hover:scale-110">
              <FaTwitter />
            </a>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-border-color">
          <p className="text-text-30 text-xs tracking-widest mb-4 uppercase">
            &copy; {currentYear} ALL RIGHTS RESERVED | <span className="text-primary">Anil Patidar</span>
          </p>
          <p className="text-text-20 text-[10px] font-orbitron tracking-widest">
            DESIGNED & DEVELOPED BY ANIL PATIDAR
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
