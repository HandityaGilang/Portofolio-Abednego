import React from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row bg-off-white pt-20 relative overflow-hidden">
      {/* Text Side */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 lg:px-32 py-12 md:py-0 order-2 md:order-1 z-10"
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-deep-navy font-sans font-medium tracking-widest uppercase mb-4 text-sm"
        >
          Industrial Engineer
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-5xl md:text-7xl font-serif font-bold text-charcoal mb-6 leading-tight"
        >
          Hello, I'm <br/> Abednego.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-charcoal/70 font-sans text-lg md:text-xl max-w-md leading-relaxed mb-10"
        >
          Bridging the gap between complex systems and operational efficiency. 
          Designing processes that work for people.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex items-center gap-4"
        >
            <a href="#achievements" className="border-b-2 border-charcoal pb-1 text-charcoal font-medium hover:text-deep-navy hover:border-deep-navy transition-all">
                View Achievements
            </a>
        </motion.div>
      </motion.div>

      {/* Image Side */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full md:w-1/2 h-[50vh] md:h-screen relative bg-charcoal/5 order-1 md:order-2 overflow-hidden"
      >
        <img 
          src="/Untitled design (2).png" 
          alt="Abednego Portrait" 
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay effect if needed */}
        <div className="absolute inset-0 bg-deep-navy/10 mix-blend-overlay"></div>
      </motion.div>
      
      {/* Scroll Indicator */}
       <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-10 md:left-20 lg:left-32 hidden md:flex flex-col items-start text-charcoal/50 z-20"
       >
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <ArrowDown size={20} />
       </motion.div>
    </section>
  );
};

export default Hero;
