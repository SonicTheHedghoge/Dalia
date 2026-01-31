import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-champagne-100">
      {/* Background Image Parallax Effect simulation */}
      <div 
        className="absolute inset-0 z-0 opacity-40 md:opacity-100"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2589&auto=format&fit=crop")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      ></div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-rose-50/90 via-rose-50/60 to-transparent md:bg-gradient-to-r md:from-white/80 md:via-white/40 md:to-transparent"></div>

      <div className="relative z-20 h-full flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-rose-200 text-rose-900 text-sm font-bold tracking-widest uppercase mb-4">
              Est. Houmt Souk
            </span>
            <h1 className="font-serif text-6xl md:text-8xl text-gray-900 leading-tight mb-6">
              Sweetness <br />
              <span className="text-rose-500 font-script text-7xl md:text-9xl ml-4 block -mt-4">Artistry</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-gray-700 mb-8 leading-relaxed max-w-lg">
              Experience the finest traditional Tunisian sweets and modern French pâtisserie in the heart of Djerba. Where every bite tells a story.
            </p>
            
            <div className="flex gap-4">
              <button className="bg-rose-900 text-white px-8 py-4 rounded-full font-serif text-lg shadow-lg hover:bg-rose-800 hover:scale-105 transition-all duration-300">
                View Our Menu
              </button>
              <button className="bg-white text-rose-900 border border-rose-200 px-8 py-4 rounded-full font-serif text-lg shadow-sm hover:bg-rose-50 transition-all duration-300">
                Book a Table
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 right-10 z-20 hidden md:block"
      >
        <div className="bg-white/30 backdrop-blur-sm p-6 rounded-2xl border border-white/50 text-right">
          <p className="font-serif text-rose-900 text-xl font-bold">4.1 ★★★★☆</p>
          <p className="text-gray-800 text-sm">Locally Loved</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;