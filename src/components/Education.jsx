import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-10 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-orbitron text-center mb-4"
          >
            My <span className="text-gradient">Education</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary rounded-full"
          ></motion.div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-[2px] h-full bg-primary/20"></div>

          <div className="space-y-12">
            {education.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="hidden md:block w-5/12"></div>
                
                <div className="z-20 flex items-center justify-center bg-dark border-2 border-primary rounded-full w-12 h-12 absolute left-0 md:left-1/2 transform -translate-x-1/2">
                  <FaGraduationCap className="text-primary" />
                </div>

                <div className="flex-1 ml-12 md:ml-0 md:flex-none md:w-5/12 glass-card p-6 rounded-2xl border border-border-color hover:border-primary/30 transition-all duration-300">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold mb-4">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold mb-2 font-orbitron">{item.degree}</h3>
                  <p className="text-text-80 font-medium mb-1">{item.institution}</p>
                  <p className="text-text-40 text-sm">{item.university}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-xs text-text-50">{item.status}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
