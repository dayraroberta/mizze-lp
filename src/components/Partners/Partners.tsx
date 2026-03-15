import React from 'react';
import './Partners.css';
import sectionGif from '../../assets/section.png';

const Partners: React.FC = () => {
  return (
    <section className="partners-section">
      <div className="partners-layout">
        <div className="partners-text">
          <p className="partners-title">O futuro chegou</p>
          <h2 className="partners-subtitle">A inovação digital que sua empresa precisa começa aqui</h2>
          <div className="partners-description">
            <p className="partners-description-text">
            Na Mizzle, tecnologia não é código — é inteligência aplicada. Somos uma consultoria focada em IA, automação e agentes inteligentes, criando softwares, aplicativos, sites e e-commerces orientados a performance. Unimos tecnologia avançada, design inteligente e estratégia para transformar desafios em soluções digitais de alto impacto.
            </p>
          </div>
        </div>

        <div className="partners-visual">
          <img 
            src={sectionGif} 
            alt="Mizzle Innovation" 
            className="partners-gif"
          />
        </div>
      </div>
    </section>
  );
};

export default Partners;
