import React from 'react';
import { Facebook, Instagram, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-rose-950 text-rose-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          <div>
            <h3 className="font-script text-4xl mb-6 text-white">Pâtisserie Dalia</h3>
            <p className="font-sans text-rose-200/80 leading-relaxed max-w-xs mx-auto md:mx-0">
              Bringing sweetness to life with every cake, pastry, and smile. Authentic Djerbian hospitality.
            </p>
          </div>

          <div>
             <h4 className="font-serif text-xl text-white mb-6 uppercase tracking-wider">Follow Us</h4>
             <div className="flex justify-center md:justify-start space-x-6">
                <a href="#" className="hover:text-white hover:scale-110 transition-all p-3 bg-white/10 rounded-full">
                  <Facebook size={24} />
                </a>
                <a href="#" className="hover:text-white hover:scale-110 transition-all p-3 bg-white/10 rounded-full">
                  <Instagram size={24} />
                </a>
             </div>
             <p className="mt-6 text-sm text-rose-200/60">
               Check our Facebook page for the latest seasonal bûches and daily specials.
             </p>
          </div>

          <div>
             <h4 className="font-serif text-xl text-white mb-6 uppercase tracking-wider">Visit Us</h4>
             <p className="font-sans text-rose-200/80">
               Houmt Souk<br/>
               Djerba, Tunisia<br/>
               +216 24 033 737
             </p>
             <button className="mt-6 border border-rose-200/30 px-6 py-2 rounded-full hover:bg-white hover:text-rose-900 transition-colors text-sm">
               Get Directions
             </button>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-rose-200/40">
          <p>&copy; {new Date().getFullYear()} Pâtisserie Dalia. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <span>Made with</span>
            <Heart size={12} className="text-red-500 fill-current" />
            <span>in Djerba</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;