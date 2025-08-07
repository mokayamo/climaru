import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import SampleSite from './components/SampleSite';
import Flow from './components/Flow';
import Pricing from './components/Pricing';
import Supervisor from './components/Supervisor';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white text-text-base font-sans">
      <Header />
      <main>
        <Hero />
        <Features />
        <SampleSite />
        <Flow />
        <Pricing />
        <Supervisor />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;