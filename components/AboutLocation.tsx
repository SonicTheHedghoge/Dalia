import React from 'react';
import { MapPin, Clock, Phone, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutLocation: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="font-serif text-5xl text-gray-900 leading-tight">
              A Tradition of <br/>
              <span className="italic text-rose-500">Excellence</span> in Djerba
            </h2>
            <p className="text-lg text-gray-600 font-sans leading-relaxed">
              Located in the vibrant Houmt Souk, Pâtisserie Dalia has established itself as a beacon of sweetness. We pride ourselves on the freshness of our products, crafting everything daily from the finest ingredients.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-start space-x-4">
                <div className="bg-rose-100 p-3 rounded-full text-rose-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-gray-800">Opening Hours</h4>
                  <p className="text-gray-600">Daily: 07:00 – 20:00</p>
                </div>
              </div>
              
               <div className="flex items-start space-x-4">
                <div className="bg-rose-100 p-3 rounded-full text-rose-600">
                  <Star size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-gray-800">Reputation</h4>
                  <p className="text-gray-600">4.1 Rating (100+ Reviews)</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-rose-100 p-3 rounded-full text-rose-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-gray-800">Location</h4>
                  <p className="text-gray-600">Houmt Souk, Djerba, Tunisia</p>
                </div>
              </div>

               <div className="flex items-start space-x-4">
                <div className="bg-rose-100 p-3 rounded-full text-rose-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-gray-800">Contact</h4>
                  <p className="text-gray-600">+216 24 033 737</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2580&auto=format&fit=crop" 
              alt="Pâtisserie Interior" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
              <div className="text-white">
                <p className="font-serif text-2xl italic">"The best start to a morning in Houmt Souk."</p>
                <p className="mt-2 font-sans text-sm opacity-80">— Local Review</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutLocation;