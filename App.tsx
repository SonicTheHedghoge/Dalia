import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuGallery from './components/MenuGallery';
import AIConsultant from './components/AIConsultant';
import AboutLocation from './components/AboutLocation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-rose-50/30 font-sans selection:bg-rose-200 selection:text-rose-900">
      <Navbar />
      <Hero />
      <MenuGallery />
      <AboutLocation />
      <AIConsultant />
      <Footer />
    </div>
  );
}

export default App;