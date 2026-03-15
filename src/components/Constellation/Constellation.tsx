import React, { useState, useRef } from 'react';
import './Constellation.css';
import exploreIcon from '../../assets/left_click.png';
import { ArrowBack, ArrowForward } from '@mui/icons-material';

const steps = [
  {
    title: '1. Planejamento',
    description: (
      <>
        Imersão estratégica no seu negócio, onde entendemos os <span className="highlight">desafios</span>, <span className="highlight">objetivos</span> e <span className="highlight">particularidades</span> do projeto. Aqui traçamos o caminho da jornada, unindo <span className="highlight">visão de futuro</span> com metas bem definidas. É o ponto de partida para garantir <span className="highlight">direção</span>, <span className="highlight">foco</span> e <span className="highlight">impacto real</span>.
      </>
    ),
    left: 15,
    top: 80,
  },
  {
    title: '2. UX/UI',
    description: (
      <>
        É aqui que <span className="highlight">transformamos ideias em experiências visuais</span>. Projetamos <span className="highlight">interfaces acessíveis e intuitivas</span> que se conectam com as pessoas e <span className="highlight">facilitam o uso</span> da solução. O foco é criar algo bonito, funcional e com sentido.
      </>
    ),
    left: 180,
    top: 200,
  },
  {
    title: '3. Arquitetura',
    description: (
      <>
        Aqui pensamos nos bastidores: <span className="highlight">como tudo vai funcionar</span>. Criamos a estrutura técnica que sustenta o sistema — <span className="highlight">segura</span>, <span className="highlight">organizada</span> e <span className="highlight">pronta para crescer</span>. Isso garante que o projeto não só funcione bem hoje, como também <span className="highlight">suporte o futuro</span>.
      </>
    ),
    left: 360,
    top: 100,
  },
  {
    title: '4. Desenvolvimento',
    description: (
      <>
        É aqui que tudo vira realidade. Desenvolvemos com <span className="highlight">código limpo</span>, <span className="highlight">boas práticas</span> e foco em <span className="highlight">performance</span>. Conectamos <span className="highlight">frontend</span>, <span className="highlight">backend</span> e <span className="highlight">dados</span> para entregar uma aplicação fluida, segura e robusta.
      </>
    ),
    left: 540,
    top: 60,
  },
  {
    title: '5. Homologação',
    description: (
      <>
        Testamos tudo com muito cuidado. Simulamos usos reais para garantir <span className="highlight">estabilidade</span>, <span className="highlight">segurança</span> e <span className="highlight">excelência técnica</span>. A ideia é: você lança <span className="highlight">sem surpresas</span>, com confiança de que está tudo funcionando como deveria.
      </>
    ),
    left: 680,
    top: -110,
  },
  {
    title: '6. Evolução',
    description: (
      <>
        Projeto entregue? Sim, mas podemos continuar. A <span className="highlight">evolução é opcional</span> — oferecemos <span className="highlight">suporte contínuo</span>, <span className="highlight">melhorias sob demanda</span> e monitoramento estratégico para manter sua solução atualizada e competitiva no mercado.
      </>
    ),
    left: 910,
    top: -10,
  },
];


const Constellation: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const mapRef = useRef<HTMLDivElement | null>(null);



  return (
    <section className="constellation-section">
      <h2 className="constellation-title">Constelação Mizzle</h2>
      <h3 className="constellation-subtitle">
        Seguimos um fluxo estruturado que garante alinhamento, performance e excelência em cada entrega
      </h3>
      <div className="explore-constellation">
        <img src={exploreIcon} className="explore-constellation-icon" alt="explore" />
        <p className="explore-constellation-text">Explore a constelação e descubra nosso processo.</p>
      </div>

      <div className="constellation-container">
        <div className="constellation-map" ref={mapRef}>
          <svg className="constellation-svg">
            <polyline
              points={steps.map(p => `${p.left},${p.top}`).join(' ')}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="2"
              fill="none"
            />
          </svg>


          {steps.map((step, index) => (
            <div
              key={index}
              className={`star-point ${index === selectedIndex ? 'active' : ''}`}
              style={{ left: `${step.left}px`, top: `${step.top}px` }}
              onClick={() => setSelectedIndex(index)}
            />
          ))}
        </div>

        <div className="constellation-card" key={selectedIndex}>
          <strong>{steps[selectedIndex].title}</strong>
          <p>{steps[selectedIndex].description}</p>
          <div className="constellation-dots">
            {steps.map((_, i) => (
              <button
                key={i}
                className={`constellation-dot${i === selectedIndex ? ' constellation-dot--active' : ''}`}
                onClick={() => setSelectedIndex(i)}
                aria-label={`Passo ${i + 1}`}
              />
            ))}
          </div>
          <div className="arrow-group">
            <ArrowBack
              className="arrow"
              onClick={() =>
                setSelectedIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1))
              }
            />
            <ArrowForward
              className="arrow"
              onClick={() =>
                setSelectedIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1))
              }
            />
          </div>

        </div>
      </div>


    </section>
  );
};

export default Constellation;
