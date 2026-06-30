import { useState, useEffect } from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import MobileNav from './components/common/MobileNav';
import Intro from './components/common/Intro';
import Home from './components/pages/Home';
import About from './components/pages/About';
import Skills from './components/pages/Skills';
import Experience from './components/pages/Experience';
import Contact from './components/pages/Contact';


function App() {
  // State to track if the intro sequence has finished
  const [showIntro, setShowIntro] = useState(true);

  // Prevent scrolling while intro is playing
  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showIntro]);

  return (
    
    <>


      {/* Show the intro screen first */}
      {showIntro && <Intro onComplete={() => setShowIntro(false)} />}

      

      {/* Render the main app behind the intro so it's ready when the intro fades */}
      <div className={`min-h-screen font-sans bg-finance-light text-finance-dark scroll-smooth md:pb-0 pb-24 relative transition-opacity duration-1000 ${
        showIntro ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'
      }`}>



        <Header />
        <main className="relative z-10">
          <Home />
          <About />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <MobileNav />
      </div>
    </>
  );
}

export default App;