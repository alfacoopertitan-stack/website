import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Statistics } from './components/Statistics';
import { Services } from './components/Services';
import { Solutions } from './components/Solutions';
import { Industries } from './components/Industries';
import { Portfolio } from './components/Portfolio';
import { TechStack } from './components/TechStack';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-slate-50 selection:bg-indigo-500/30">
      <Navbar />
      <Hero />
      <Statistics />
      <Services />
      <Solutions />
      <Industries />
      <Portfolio />
      <TechStack />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
