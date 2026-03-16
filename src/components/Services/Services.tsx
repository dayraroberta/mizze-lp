import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Services.css';

interface ServiceData {
  tab: string;
  title: string;
  description: string;
  extraDescription?: string;
  cta: string;
  badges: string[];
  image?: string;
}

const servicesData: ServiceData[] = [
  {
    tab: 'Desenvolvimento de Software',
    title: 'Soluções personalizadas para necessidades específicas.',
    description:
      'Desenvolvemos sistemas personalizados que se adaptam às operações do seu negócio. Automatize processos, otimize fluxos e ganhe eficiência com softwares sob medida, construídos com as tecnologias mais avançadas do mercado.',
    cta: 'Comece seu software agora!',
    badges: ['Seguro', 'Navegação', 'Sob medida'],
    image: '/assets/service-software.jpg',
  },
  {
    tab: 'Aplicativos Mobile',
    title: 'Tecnologia na palma da mão, com performance e experiência de qualidade',
    description:
      'Criamos aplicativos nativos e híbridos com foco total em performance, design intuitivo e experiência do usuário. Do conceito ao deploy nas lojas, desenvolvemos apps que se destacam e retêm usuários.',
    cta: 'Solicite um orçamento',
    badges: ['Rápido', 'Intuitivo', 'Multiplataforma'],
    image: '/assets/service-mobile.jpg',
  },
  {
    tab: 'Sites',
    title: 'Comece a automatizar com um site profissional e estratégico',
    description:
      'Desenvolvemos sites institucionais, landing pages e portais com design premium, performance otimizada e SEO estratégico. Cada página é pensada para converter visitantes em clientes e fortalecer sua marca no digital.',
    cta: 'Solicite um orçamento',
    badges: ['Responsivo', 'SEO', 'Conversão'],
    image: '/assets/service-sites.jpg',
  },
  {
    tab: 'E-commerces',
    title: 'Do físico ao digital: seu comércio em nova fase',
    description:
      'Do design ao checkout, desenvolvemos e-commerces com foco em performance, usabilidade e escalabilidade. Integramos as melhores plataformas do mercado, com recursos avançados para gestão, marketing e vendas. Seja para lançar sua primeira loja ou escalar uma operação existente, entregamos soluções sob medida para o seu negócio.',
    extraDescription:
      'Seu e-commerce rápido, indexável e pronto para performar nos buscadores. Integramos com ERP, gateways de pagamento, logística e marketplaces como Mercado Livre, Magalu e Amazon.',
    cta: 'Vamos começar seu e-commerce',
    badges: ['Seguro', 'Checkout rápido', 'Integrações'],
    image: '/assets/service-ecommerce.jpg',
  },
  {
    tab: 'Automações',
    title: 'Automatize processos e libere o potencial da sua equipe',
    description:
      'Criamos automações inteligentes que eliminam tarefas repetitivas, integram sistemas e aceleram fluxos de trabalho. De workflows internos a integrações entre plataformas, transformamos operações manuais em processos eficientes que funcionam 24/7.',
    cta: 'Automatize agora',
    badges: ['Eficiência', 'Integração', '24/7'],
    image: '/assets/service-automation.jpg',
  },
  {
    tab: 'Inteligência Artificial',
    title: 'Inteligência artificial sob medida para o seu negócio',
    description:
      'Quer fazer algo com inteligência artificial? Nós fazemos. De chatbots e assistentes virtuais a modelos preditivos e agentes autônomos — transformamos IA em soluções reais que geram resultado. Não importa o desafio, a gente encontra o caminho.',
    cta: 'Descubra o que a IA pode fazer por você',
    badges: ['IA', 'Agentes', 'Inovação'],
    image: '/assets/service-ia.jpg',
  },
];

const badgePositions: React.CSSProperties[] = [
  { top: '12%', right: '-14px' },
  { bottom: '18%', left: '-18px' },
  { bottom: '8%', right: '10%' },
];

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25, ease: 'easeIn' as const } },
};

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const currentService = servicesData[activeTab];

  // Auto-scroll carrossel lento nos tabs (mobile)
  const tabsRef = useRef<HTMLDivElement>(null);
  const scrollDirection = useRef(1);
  const isPaused = useRef(false);

  const pauseScroll = useCallback(() => { isPaused.current = true; }, []);
  const resumeScroll = useCallback(() => { isPaused.current = false; }, []);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;

    const speed = 0.5; // px por frame
    let rafId: number;

    const step = () => {
      if (!isPaused.current && el.scrollWidth > el.clientWidth) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        el.scrollLeft += speed * scrollDirection.current;

        if (el.scrollLeft >= maxScroll) scrollDirection.current = -1;
        if (el.scrollLeft <= 0) scrollDirection.current = 1;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    el.addEventListener('touchstart', pauseScroll, { passive: true });
    el.addEventListener('touchend', resumeScroll, { passive: true });
    el.addEventListener('mouseenter', pauseScroll);
    el.addEventListener('mouseleave', resumeScroll);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('touchstart', pauseScroll);
      el.removeEventListener('touchend', resumeScroll);
      el.removeEventListener('mouseenter', pauseScroll);
      el.removeEventListener('mouseleave', resumeScroll);
    };
  }, [pauseScroll, resumeScroll]);

  return (
    <section className="services-section" id="servicos">
      <h2 className="services-title">Conheça os nossos serviços</h2>

      <div className="services-tabs" ref={tabsRef}>
        {servicesData.map((service, index) => (
          <button
            key={service.tab}
            className={`services-tab${activeTab === index ? ' services-tab--active' : ''}`}
            onClick={() => setActiveTab(index)}
            type="button"
          >
            {service.tab}
            {activeTab === index && (
              <motion.span
                className="services-tab-bg"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="services-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="services-card-inner"
            variants={cardVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="services-card-text">
              <h3 className="services-card-title">{currentService.title}</h3>
              <p className="services-card-description">{currentService.description}</p>
              {currentService.extraDescription && (
                <p className="services-card-description services-card-description--extra">
                  {currentService.extraDescription}
                </p>
              )}
              <a href="#contato" className="services-card-cta">
                {currentService.cta}
              </a>
            </div>

            <div className="services-card-visual">
              {currentService.image ? (
                <img
                  src={currentService.image}
                  alt={currentService.tab}
                  className="services-card-image"
                  loading="lazy"
                />
              ) : (
                <div className="services-card-image-placeholder">
                  <div className="services-card-image-accent" />
                  <div className="services-card-image-box">
                    <div className="services-card-image-grid">
                      <span className="services-card-image-line" />
                      <span className="services-card-image-line" />
                      <span className="services-card-image-line" />
                    </div>
                  </div>
                </div>
              )}

              {currentService.badges.map((badge, i) => (
                <motion.span
                  key={badge}
                  className="services-badge"
                  style={badgePositions[i % badgePositions.length]}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.35, ease: 'easeOut' }}
                >
                  <span className="services-badge-check">&#10003;</span>
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Services;
