import React from 'react';
import { Coffee, Trees } from 'lucide-react';
import { motion } from 'framer-motion';

const Personal: React.FC = () => {
  return (
    <section id="personal" className="py-20 md:py-32 bg-charcoal text-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
            
            {/* Text Content */}
            <div className="md:w-1/2 flex flex-col justify-center">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-off-white/50 font-sans font-medium tracking-widest uppercase text-sm block mb-2"
                >
                  Beyond Engineering
                </motion.span>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-4xl md:text-5xl font-serif font-bold text-white mb-8"
                >
                  Nature & Coffee.
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-off-white/70 font-sans text-lg leading-relaxed mb-8"
                >
                    When I'm not optimizing systems, I'm recharging in nature or exploring the art of coffee brewing. 
                    Finding balance is essential to creativity and sustained performance.
                </motion.p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                      className="bg-white/5 p-6 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors"
                    >
                        <Trees className="text-off-white mb-4" size={32} />
                        <h3 className="text-xl font-serif font-semibold mb-2">Nature</h3>
                        <p className="text-off-white/60 text-sm">Hiking trails and disconnecting to reconnect.</p>
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8, duration: 0.6 }}
                      className="bg-white/5 p-6 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors"
                    >
                        <Coffee className="text-off-white mb-4" size={32} />
                        <h3 className="text-xl font-serif font-semibold mb-2">Coffee</h3>
                        <p className="text-off-white/60 text-sm">Pour-over enthusiast. Seeking the perfect bloom.</p>
                    </motion.div>
                </div>
            </div>

            {/* Visuals */}
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="bg-white/10 h-64 md:h-full w-full relative overflow-hidden"
                >
                     <div className="absolute inset-0 flex items-center justify-center text-white/20 font-serif italic">Nature Shot</div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="bg-white/10 h-64 md:h-full w-full relative overflow-hidden mt-8 md:mt-16"
                >
                     <div className="absolute inset-0 flex items-center justify-center text-white/20 font-serif italic">Coffee Shot</div>
                </motion.div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Personal;
