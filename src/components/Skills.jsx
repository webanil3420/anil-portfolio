import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-16 md:py-24 bg-dark-blue/30 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-10 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-orbitron text-center mb-4"
          >
            My <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Frontend Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-8 font-orbitron flex items-center gap-3">
              <span className="w-8 h-[2px] bg-primary"></span>
              Frontend Development
            </h3>
            <div className="space-y-6">
              {skills.frontend.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-text-80">{skill.name}</span>
                    <span className="text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-text-5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
                    >
                      <div className="absolute top-0 right-0 w-2 h-2 bg-white rounded-full blur-[4px]"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* App & Design Skills */}
          <div className="flex flex-col gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-8 font-orbitron flex items-center gap-3">
                <span className="w-8 h-[2px] bg-secondary"></span>
                App & UI/UX Design
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[...skills.appDev, ...skills.graphicDesign].map((skill, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="glass-card p-4 rounded-xl flex flex-col items-center text-center group"
                  >
                    <div className="relative w-16 h-16 mb-4">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="transparent"
                          className="text-text-5"
                        />
                        <motion.circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="transparent"
                          strokeDasharray={175.9}
                          initial={{ strokeDashoffset: 175.9 }}
                          whileInView={{ strokeDashoffset: 175.9 - (175.9 * skill.level) / 100 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="text-primary group-hover:text-accent transition-colors"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                        {skill.level}%
                      </div>
                    </div>
                    <span className="text-sm font-medium text-text-70">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 font-orbitron">Other Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.others.map((skill, index) => (
                  <span key={index} className="px-4 py-2 glass-card rounded-lg text-xs font-medium text-text-60 hover:text-primary transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
              
              <h3 className="text-xl font-bold mt-8 mb-4 font-orbitron">Extra Experience</h3>
              <div className="flex flex-wrap gap-2">
                {skills.extra.map((skill, index) => (
                  <span key={index} className="px-4 py-2 border border-border-color rounded-lg text-xs font-medium text-text-40 italic">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
