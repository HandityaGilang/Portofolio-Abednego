import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, Users, Zap } from 'lucide-react';

const achievements = [
  {
    id: 1,
    metric: '15%',
    label: 'Cost Reduction',
    company: 'Global Manufacturing Inc.',
    description: 'Streamlined inventory management systems, resulting in significant reduction of carrying costs.',
    icon: TrendingUp,
  },
  {
    id: 2,
    metric: '200+',
    label: 'Hours Saved',
    company: 'Tech Solutions Ltd.',
    description: 'Automated workflow inefficiencies, saving over 200 man-hours annually for the engineering team.',
    icon: Clock,
  },
  {
    id: 3,
    metric: '20%',
    label: 'Waste Reduced',
    company: 'Global Manufacturing Inc.',
    description: 'Implemented lean manufacturing principles that directly reduced material waste in the first year.',
    icon: Zap,
  },
   {
    id: 4,
    metric: '100%',
    label: 'Compliance',
    company: 'Logistics Corp',
    description: 'Developed SOPs ensuring 100% adherence to new safety and operational regulations.',
    icon: Users,
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-deep-navy font-sans font-medium tracking-widest uppercase text-sm block mb-2">Impact & Results</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal">Key Achievements.</h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {achievements.map((item) => (
            <motion.div 
              key={item.id} 
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-off-white p-8 border border-charcoal/5 hover:shadow-xl hover:border-deep-navy/20 transition-all duration-300 group"
            >
              <div className="mb-6 p-3 bg-white w-fit rounded-full text-deep-navy group-hover:bg-deep-navy group-hover:text-white transition-colors">
                <item.icon size={24} />
              </div>
              <h3 className="text-5xl font-serif font-bold text-charcoal mb-2 group-hover:text-deep-navy transition-colors">{item.metric}</h3>
              <span className="block text-sm font-bold uppercase tracking-widest text-deep-navy mb-4">{item.label}</span>
              <p className="text-xs font-sans text-charcoal/40 mb-2 uppercase tracking-wide">{item.company}</p>
              <p className="text-charcoal/70 font-sans leading-relaxed text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
