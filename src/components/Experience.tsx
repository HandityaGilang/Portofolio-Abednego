import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    role: 'Senior Industrial Engineer',
    company: 'Global Manufacturing Inc.',
    period: '2021 - Present',
    description: 'Leading a team of engineers to optimize production lines and implement Industry 4.0 technologies. Successfully reduced waste by 20% within the first year.',
  },
  {
    id: 2,
    role: 'Process Engineer',
    company: 'Tech Solutions Ltd.',
    period: '2018 - 2021',
    description: 'Analyzed workflow inefficiencies and introduced automation solutions that saved 200+ hours annually. Collaborated with cross-functional teams to streamline operations.',
  },
  {
    id: 3,
    role: 'Junior Analyst',
    company: 'Logistics Corp',
    period: '2016 - 2018',
    description: 'Assisted in supply chain data analysis and inventory forecasting models. Developed standard operating procedures (SOPs) for warehouse management.',
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-32 bg-off-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-deep-navy font-sans font-medium tracking-widest uppercase text-sm block mb-2">Career Path</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal">Work Experience.</h2>
        </motion.div>

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 group border-t border-charcoal/10 py-12 first:border-t-0 md:first:border-t"
            >
               <div className="md:col-span-3">
                  <span className="text-lg font-sans font-medium text-charcoal/50 tracking-widest">{exp.period}</span>
               </div>
               <div className="md:col-span-9">
                  <h3 className="text-3xl font-serif font-medium text-charcoal mb-2">{exp.role}</h3>
                  <h4 className="text-lg font-sans text-deep-navy mb-6">{exp.company}</h4>
                  <p className="text-charcoal/70 font-sans leading-relaxed max-w-2xl text-lg">{exp.description}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
