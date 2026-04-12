import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Globe, Linkedin, Phone, FileText } from 'lucide-react';
import { personalInfo } from '../data';

const Contact = () => {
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
    <section id="contact" className="py-32 relative">
      <div className="max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
              Let's connect <br />
              <span className="text-gray-500">directly.</span>
            </h2>
            <p className="text-xl text-gray-400 font-light max-w-md mb-12">
              Open to internships, developer roles, and collaborative projects. You can reach me by email, phone, LinkedIn, GitHub, or download my resume directly.
            </p>
            
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex gap-6"
            >
              {[
                { icon: Mail, href: `mailto:${personalInfo.email}` },
                { icon: Github, href: personalInfo.github },
                { icon: Linkedin, href: personalInfo.linkedin },
                { icon: Globe, href: personalInfo.website },
                { icon: FileText, href: personalInfo.resume, download: 'Aniket-Kumar-Resume.pdf' },
                { icon: Phone, href: `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}` }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  variants={item}
                  download={social.download}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-wider text-gray-500">Email</label>
              <a
                href={`mailto:${personalInfo.email}`}
                className="block w-full border-b border-white/10 py-4 text-white text-lg hover:border-white transition-colors"
              >
                {personalInfo.email}
              </a>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-wider text-gray-500">Phone</label>
              <a
                href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                className="block w-full border-b border-white/10 py-4 text-white text-lg hover:border-white transition-colors"
              >
                {personalInfo.phone}
              </a>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-wider text-gray-500">GitHub</label>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="block w-full border-b border-white/10 py-4 text-white text-lg hover:border-white transition-colors break-all"
              >
                {personalInfo.github}
              </a>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-wider text-gray-500">LinkedIn</label>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="block w-full border-b border-white/10 py-4 text-white text-lg hover:border-white transition-colors break-all"
              >
                {personalInfo.linkedin}
              </a>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-wider text-gray-500">Resume</label>
              <a
                href={personalInfo.resume}
                download="Aniket-Kumar-Resume.pdf"
                className="block w-full border-b border-white/10 py-4 text-white text-lg hover:border-white transition-colors break-all"
              >
                Download Aniket Kumar Resume
              </a>
            </div>
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-wider text-gray-500">Portfolio</label>
              <a
                href={personalInfo.website}
                target="_blank"
                rel="noreferrer"
                className="block w-full border-b border-white/10 py-4 text-white text-lg hover:border-white transition-colors break-all"
              >
                {personalInfo.website}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
