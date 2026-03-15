import { useEffect, useState } from 'react'
import frame from './assets/frame.png'
import './App.css'
import Header from './components/Header/Header'
import HeroContent from './components/Hero/HeroContent'
import Partners from './components/Partners/Partners'
import Services from './components/Services/Services'
import Constellation from './components/Constellation/Constellation'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import { motion } from 'framer-motion'

function App() {
  const [starsRotation, setStarsRotation] = useState(0);
  const [planetOpacity, setPlanetOpacity] = useState(1);
  const [titleOpacity, setTitleOpacity] = useState(0);

  useEffect(() => {
    // Fade in inicial do título
    const initialFadeTimeout = setTimeout(() => {
      setTitleOpacity(1);
    }, 300);

    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      
      // Rotação das estrelas
      const newRotation = scrollY * 0.5;
      setStarsRotation(newRotation);
      
      // Efeito de fade no planeta
      const planetFadeStart = 150;
      const planetFadeEnd = 500;
      
      if (scrollY <= planetFadeStart) {
        setPlanetOpacity(1);
      } else if (scrollY >= planetFadeEnd) {
        setPlanetOpacity(0.05);
      } else {
        const fadeProgress = (scrollY - planetFadeStart) / (planetFadeEnd - planetFadeStart);
        setPlanetOpacity(1 - (fadeProgress * 0.95));
      }

      // Efeito de fade no título
      const titleFadeStart = 50;
      const titleFadeEnd = 300;
      
      if (scrollY <= titleFadeStart) {
        setTitleOpacity(1);
      } else if (scrollY >= titleFadeEnd) {
        setTitleOpacity(0.05);
      } else {
        const titleFadeProgress = (scrollY - titleFadeStart) / (titleFadeEnd - titleFadeStart);
        setTitleOpacity(1 - (titleFadeProgress * 0.95));
      }
    };

    // Event listeners
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('scroll', handleScroll);
    
    // Teste inicial
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
      clearTimeout(initialFadeTimeout);
    };
  }, []);

  return (
    <div className="landing-page">
      <img 
        src={frame} 
        alt="full-frame" 
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100vw',
          height: '100vh',
          zIndex: 15, 
          pointerEvents: 'none',
          objectFit: 'cover'
        }} 
      />
      <Header />
      <HeroContent 
        starsRotation={starsRotation}
        planetOpacity={planetOpacity}
        titleOpacity={titleOpacity}
      />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <Partners />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <Services />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <Constellation />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        id="contato"
      >
        <Contact />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Footer />
      </motion.div>
    </div>
  )
}

export default App
