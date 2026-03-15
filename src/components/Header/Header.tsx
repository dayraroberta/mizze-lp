import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header>
      <div className="logo-wrapper">
        <div className="logo-glow"></div>
        <img 
          src="/src/assets/mizzle_header.svg" 
          alt="Mizzle Header" 
          className="mizzleheader" 
        />
      </div>
      <div className="btn-container">
        <a href="#contato" className="btn-primary">
          <span>Comece um projeto</span>
        </a>
      </div>
    </header>
  );
};

export default Header; 
 