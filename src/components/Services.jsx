import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaReact, FaPalette, FaChevronRight, FaBriefcase } from 'react-icons/fa';
import { BsCodeSlash } from 'react-icons/bs';
import { MdOutlineDevices } from 'react-icons/md';
import { BiMobileAlt } from 'react-icons/bi';
import { HiOutlineLightBulb } from 'react-icons/hi';
import { RiLayoutMasonryLine } from 'react-icons/ri';
import { SiIonic } from 'react-icons/si';

const iconMap = {
  BsCodeSlash: BsCodeSlash,
  MdOutlineDevices: MdOutlineDevices,
  FaReact: FaReact,
  BiMobileAlt: BiMobileAlt,
  FaPalette: FaPalette,
  HiOutlineLightBulb: HiOutlineLightBulb,
  RiLayoutMasonryLine: RiLayoutMasonryLine,
  SiIonic: SiIonic
};

const Services = () => {
  const { services } = portfolioData;

  return (
    <section id="services" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-orbitron text-center mb-4"
          >
            My <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || FaBriefcase;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card p-8 rounded-2xl group hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-8 -mt-8 group-hover:bg-primary/20 transition-all duration-500"></div>

                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-dark transition-all duration-300 neon-glow">
                  <IconComponent size={28} />
                </div>

                <h3 className="text-xl font-bold mb-4 font-orbitron group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-text-50 leading-relaxed text-sm">
                  {service.description}
                </p>

                <div className="mt-8 flex items-center text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 tracking-[0.2em]">
                  READ MORE <FaChevronRight className="ml-2" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
