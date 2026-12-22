import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Menu from './components/Menu.jsx';
import Gallery from './components/Gallery.jsx';
import Location from './components/Location.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-off-white text-obsidian">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-obsidian focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-pure"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Menu />
        <Gallery />
        <Location />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
