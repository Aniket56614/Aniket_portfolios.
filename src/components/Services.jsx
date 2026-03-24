import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowUpRight, BadgeCheck, BookOpen, Brain } from 'lucide-react';
import { certificates } from '../data';

const Services = () => {
  const icons = [Award, BookOpen, BadgeCheck, Brain, Award];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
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
    <section id="services" className="py-32 relative">
      <div className="max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-white">
            Certifications
          </h2>
          <div className="h-[1px] w-full bg-white/10"></div>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 xl:grid-cols-5 gap-8"
        >
          {certificates.map((certificate, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.div
                key={index}
                variants={item}
                className="group border border-white/10 p-6 bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-300"
              >
                <div className="mb-6 text-gray-400 group-hover:text-white transition-colors duration-300">
                  <Icon size={32} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{certificate.name}</h3>
                <p className="text-gray-400 leading-relaxed text-lg font-light group-hover:text-gray-300 transition-colors">
                  {certificate.issuer} • {certificate.date}
                </p>
                <div className="mt-6">
                  {certificate.link ? (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm uppercase tracking-[0.2em] text-white/80 hover:bg-white hover:text-black transition-all duration-300"
                    >
                      Verify Certificate
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm uppercase tracking-[0.2em] text-gray-500">
                      Verification Unavailable
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
