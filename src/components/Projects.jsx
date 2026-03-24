import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data';

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const listContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const listItem = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    }
  };

  return (
    <section id="projects" className="py-32 relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 flex items-end justify-between border-b border-white/10 pb-8"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
              Projects
            </h2>
            <p className="text-gray-400 text-lg max-w-md font-light">
              Resume-backed projects focused on full-stack development, product usability, and real-world workflows.
            </p>
          </div>
          <span className="text-gray-500 font-mono hidden md:block">
            (0{projects.length})
          </span>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* Sticky Image Preview (Desktop) */}
          <div className="hidden lg:block w-1/2 relative">
            <div className="sticky top-32 h-[600px] w-full rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredIndex}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_35%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02)),linear-gradient(180deg,#111827,#020617)]"
                />
              </AnimatePresence>
              
              {/* Overlay Info */}
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 to-transparent">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-400 mb-2 font-mono">{projects[hoveredIndex].category}</p>
                    <p className="text-white text-lg font-light max-w-md">{projects[hoveredIndex].description}</p>
                  </div>
                  <div className="flex gap-2">
                    {projects[hoveredIndex].techStack.slice(0, 4).map((t, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs text-white border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project List */}
          <motion.div 
            variants={listContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={listItem}
                onMouseEnter={() => setHoveredIndex(index)}
                className={`group py-12 border-b border-white/10 cursor-pointer transition-all duration-300 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-40 hover:opacity-100'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="text-sm font-mono text-gray-500 pt-2">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-300">
                      {project.title}
                    </h3>
                    <div className="lg:hidden mb-6 rounded-xl overflow-hidden h-64 w-full bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03)),linear-gradient(180deg,#111827,#020617)] p-6 flex flex-col justify-end">
                      <p className="text-sm text-gray-400 mb-2 font-mono">{project.period}</p>
                      <p className="text-white text-lg font-light">{project.description}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 font-light">{project.category}</span>
                      <span className="text-gray-500 font-mono text-sm">{project.period}</span>
                    </div>
                    <div className="mt-6 space-y-3">
                      {project.points.slice(0, 3).map((point, pointIndex) => (
                        <p key={pointIndex} className="text-sm leading-relaxed text-gray-400">
                          {point}
                        </p>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {project.techStack.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 border border-white/10 text-gray-300 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors"
                      >
                        {project.cta || 'Open Project'}
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <ArrowUpRight className="text-white" size={24} />
                    </a>
                  ) : (
                    <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowUpRight className="text-white" size={24} />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
