import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Achievements from './components/Achievements';
import Experience from './components/Experience';
import Personal from './components/Personal';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-off-white">
      <Navbar />
      <Hero />
      <Achievements />
      <Experience />
      <Personal />
      <Footer />
    </div>
  );
}

export default App;
