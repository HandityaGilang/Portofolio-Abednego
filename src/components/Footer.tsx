import React from 'react';
import { Linkedin, Mail, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 border-t border-charcoal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="font-serif text-xl font-bold text-charcoal">ABEDNEGO.</span>
        </div>
        
        <div className="flex space-x-6">
           <a href="#" className="text-charcoal/60 hover:text-deep-navy transition-colors">
             <Linkedin size={20} />
           </a>
           <a href="#" className="text-charcoal/60 hover:text-deep-navy transition-colors">
             <Mail size={20} />
           </a>
           <a href="#" className="text-charcoal/60 hover:text-deep-navy transition-colors">
             <Github size={20} />
           </a>
        </div>
        
        <div className="mt-4 md:mt-0 text-sm text-charcoal/40 font-sans">
          © {new Date().getFullYear()} Abednego. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
