import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import BrandDNA from './components/BrandDNA';
import PlansDemo from './components/PlansDemo';
import Methodology from './components/Methodology';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export default function App() {
  const [contactContext, setContactContext] = useState(null);

  const openContact = (context) => {
    if (context && typeof context === 'object' && !('nativeEvent' in context)) {
      setContactContext(context);
    } else {
      setContactContext({});
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-carbon text-ice flex flex-col justify-between selection:bg-petrol/25 selection:text-ice"
    >
      <Navbar onOpenContact={openContact} />

      <main className="flex-grow">
        <Hero onOpenContact={openContact} />
        <Solutions onOpenContact={openContact} />
        <BrandDNA />
        <PlansDemo onOpenContact={openContact} />
        <Methodology onOpenContact={openContact} />
        <ContactSection onOpenContact={openContact} />
      </main>

      <Footer onOpenContact={openContact} />

      <ContactModal
        isOpen={contactContext !== null}
        context={contactContext}
        onClose={() => setContactContext(null)}
      />
    </div>
  );
}
