import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { FullPortfolio } from './components/FullPortfolio';

function App() {
  const [showFullPortfolio, setShowFullPortfolio] = useState(false);

  if (showFullPortfolio) {
    return <FullPortfolio onBack={() => setShowFullPortfolio(false)} />;
  }

  return (
    <div className="min-h-screen bg-black">
      <Hero onViewPortfolio={() => setShowFullPortfolio(true)} />
      <Portfolio onViewFullPortfolio={() => setShowFullPortfolio(true)} />
      <About />
      <Services />
      <Contact />
    </div>
  );
}

export default App;