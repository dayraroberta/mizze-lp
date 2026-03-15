import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import planetGlow from '../../assets/PLANETA_optimized.png';
import './HeroContent.css';
import HeroPlanet from './HeroPlanet';

interface HeroContentProps {
  starsRotation: number;
  planetOpacity: number;
  titleOpacity: number;
}

const HeroContent: React.FC<HeroContentProps> = ({
  starsRotation,
  planetOpacity,
  titleOpacity,
}) => {
  
  return (
    <div className="hero-content">
      <h1
        style={{
          opacity: titleOpacity,
          transition: 'opacity 0.3s ease-out',
        }}
      >
        Soluções inteligentes para um universo
        <br />
        em <span className="gradient-text">constante evolução</span>
      </h1>

      <div className="planet-container">
        <div
          className="planet-3d planet-3d-canvas"
          
          style={{
            opacity: planetOpacity,
            transition: 'opacity 0.3s ease-out',
          }}
        >
          <div className="planet-canvas-wrapper">
            <Suspense fallback={<div className="planet-canvas-loading" />}>
              <Canvas
                camera={{ position: [0, 0, 2.2], fov: 50 }}
                gl={{ 
                  antialias: false, 
                  alpha: false,
                  powerPreference: 'low-power',
                  preserveDrawingBuffer: false
                }}
                dpr={Math.min(window.devicePixelRatio, 1.5)}
                frameloop="always"
                style={{ background: 'transparent' }}
                performance={{ min: 0.5 }}
              >
                <HeroPlanet textureUrl={planetGlow} mouseX={0} mouseY={0} />
              </Canvas>
            </Suspense>
          </div>
        </div>

        <div
          className="stars-container"
          style={{
            transform: `rotate(${starsRotation}deg)`,
          }}
        >
          {/* estrelas */}
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
