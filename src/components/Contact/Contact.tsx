import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  solution: string;
  message: string;
  autorizacao: boolean;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    solution: '',
    message: '',
    autorizacao: false,
  });

  const formatPhone = (value: string): string => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits.length ? `(${digits}` : '';
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (name === 'phone') {
      setFormData((prev) => ({ ...prev, phone: formatPhone(value) }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current!,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        solution: '',
        message: '',
        autorizacao: false,
      });

      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section className="contact-section" id="contato">
      <div className="contact-container">
        <div className="contact-left">
          <img src="/assets/comment-smile.png" alt="" className="contact-smile-icon" />
          <h2 className="contact-title">
            Pronto para dar o próximo passo com seu negócio?
          </h2>
          <p className="contact-description">
            Conte com a gente para criar soluções que aceleram seus resultados.
            Escolha o que você precisa e fale com alguém do nosso time!
          </p>
        </div>

        <div className="contact-right">
          <form className="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="contact-field">
              <label className="contact-label" htmlFor="name">
                Nome <span className="contact-required">*</span>
              </label>
              <input
                className="contact-input"
                type="text"
                id="name"
                name="name"
                placeholder="Seu nome completo"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label className="contact-label" htmlFor="email">
                E-mail <span className="contact-required">*</span>
              </label>
              <input
                className="contact-input"
                type="email"
                id="email"
                name="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label className="contact-label" htmlFor="phone">
                Telefone (Whatsapp) <span className="contact-required">*</span>
              </label>
              <input
                className="contact-input"
                type="tel"
                id="phone"
                name="phone"
                placeholder="(00) 00000-0000"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label className="contact-label" htmlFor="solution">
                Qual solução você busca? <span className="contact-required">*</span>
              </label>
              <select
                className="contact-select"
                id="solution"
                name="solution"
                value={formData.solution}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Selecionar solução...
                </option>
                <option value="desenvolvimento-software">Desenvolvimento de Software</option>
                <option value="aplicativos-mobile">Aplicativos Mobile</option>
                <option value="sites">Sites</option>
                <option value="e-commerces">E-commerces</option>
                <option value="automacoes">Automações</option>
                <option value="inteligencia-artificial">Inteligência Artificial</option>
                <option value="consultoria">Consultoria</option>
                <option value="outro">Outro</option>
              </select>
            </div>

            <div className="contact-field">
              <label className="contact-label" htmlFor="message">
                Mensagem <span className="contact-required">*</span>
              </label>
              <textarea
                className="contact-textarea"
                id="message"
                name="message"
                placeholder="Conte um pouco sobre o que precisa..."
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-checkbox-wrapper">
              <label className="contact-checkbox-label">
                <input
                  className="contact-checkbox"
                  type="checkbox"
                  name="autorizacao"
                  checked={formData.autorizacao}
                  onChange={handleChange}
                />
                <span className="contact-checkbox-custom" />
                <span className="contact-checkbox-text">
                  Autorizo o uso das minhas informações para receber
                  comunicações sobre os serviços oferecidos.
                </span>
              </label>
            </div>

            <button
              className={`contact-submit ${status === 'sending' ? 'contact-submit--sending' : ''}`}
              type="submit"
              disabled={status === 'sending' || !formData.autorizacao}
            >
              {status === 'sending' ? 'Enviando...' : 'Enviar'}
            </button>

            {status === 'success' && (
              <p className="contact-feedback contact-feedback--success">
                Mensagem enviada com sucesso! Entraremos em contato em breve.
              </p>
            )}
            {status === 'error' && (
              <p className="contact-feedback contact-feedback--error">
                Erro ao enviar. Tente novamente ou entre em contato pelo Instagram.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
