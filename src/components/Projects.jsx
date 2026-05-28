import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import { portfolioData } from '../data/portfolioData';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-16 md:py-24 bg-dark-blue/20 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col items-center mb-10 md:mb-16 px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-orbitron text-center mb-4"
          >
            Project <span className="text-gradient">Showcase</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary rounded-full"
          ></motion.div>
        </div>

        <div className="w-full py-10 px-2 md:px-6">
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            preventClicks={false}
            preventClicksPropagation={false}
            touchStartPreventDefault={false}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="mySwiper w-full max-w-6xl"
          >
            {projects.map((project, index) => (
              <SwiperSlide key={index} className="w-[280px] sm:w-[320px] md:w-[500px] group">
                <div className="glass-card rounded-3xl overflow-hidden relative">
                  <div className="h-[200px] md:h-[300px] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-xl md:text-2xl font-bold font-orbitron mb-2 text-primary">{project.title}</h3>
                    <p className="text-text-60 text-sm mb-6 line-clamp-2">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.techStack.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-text-5 border border-border-color rounded-full text-[10px] font-bold text-text-40 uppercase tracking-widest">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 relative z-50">
                      <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 py-3 glass-card text-center rounded-xl text-primary font-bold text-sm hover:bg-primary hover:text-dark transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <FaExternalLinkAlt /> LIVE PREVIEW
                      </a>
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-text-main hover:text-primary transition-all duration-300 cursor-pointer"
                      >
                        <FaGithub size={20} />
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      
      <style>{`
        .swiper-slide {
          background-position: center;
          background-size: cover;
        }
        .swiper-pagination-bullet {
          width: 20px;
          height: 4px;
          border-radius: 2px;
          transition: all 0.3s;
        }
        .swiper-pagination-bullet-active {
          width: 40px;
          background: #00d2ff !important;
        }
      `}</style>
    </section>
  );
};

export default Projects;
