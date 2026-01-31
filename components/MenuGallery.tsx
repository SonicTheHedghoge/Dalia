import React from 'react';
import { motion } from 'framer-motion';
import { MenuItem } from '../types';

const items: MenuItem[] = [
  {
    id: 1,
    title: "Kaak Warka",
    description: "The crown jewel of Tunisian sweets. Almond paste infused with rose water wrapped in delicate dough.",
    image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?q=80&w=2671&auto=format&fit=crop",
    category: "traditional"
  },
  {
    id: 2,
    title: "La Bûche Royale",
    description: "Our signature seasonal delight. Rich chocolate ganache with a praline crunch center.",
    image: "https://images.unsplash.com/photo-1639587405886-0975fa2d515f?q=80&w=2574&auto=format&fit=crop",
    category: "cake"
  },
  {
    id: 3,
    title: "Morning Croissant",
    description: "Buttery, flaky, and golden. Baked fresh every morning at 7:00 AM.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f40388085?q=80&w=2526&auto=format&fit=crop",
    category: "pastry"
  },
  {
    id: 4,
    title: "Pistachio Macaron",
    description: "Delicate meringue shells sandwiched with creamy pistachio buttercream.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=2670&auto=format&fit=crop",
    category: "pastry"
  },
   {
    id: 5,
    title: "Café Direct",
    description: "Premium roasted coffee, the perfect companion to our sweets.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2670&auto=format&fit=crop",
    category: "drink"
  },
  {
    id: 6,
    title: "Fruit Tartlet",
    description: "Seasonal fresh fruits on a vanilla custard base and crisp tart shell.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=2568&auto=format&fit=crop",
    category: "pastry"
  }
];

const MenuGallery: React.FC = () => {
  return (
    <section id="menu" className="py-20 bg-champagne-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-rose-900 mb-4">Our Creations</h2>
          <div className="h-1 w-20 bg-rose-400 mx-auto"></div>
          <p className="mt-6 text-gray-600 font-sans max-w-2xl mx-auto">
            From the heart of Houmt Souk, we bring you a fusion of heritage and artistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-72 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2">{item.category}</div>
                <h3 className="font-serif text-2xl text-gray-900 mb-3 group-hover:text-rose-700 transition-colors">{item.title}</h3>
                <p className="text-gray-600 font-sans leading-relaxed">{item.description}</p>
                <button className="mt-6 text-rose-900 font-bold border-b-2 border-rose-200 hover:border-rose-900 transition-all pb-1">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuGallery;