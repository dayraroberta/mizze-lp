import React from 'react';
import mizzleLogo from '../../assets/mizzle_header.svg';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <img src={mizzleLogo} alt="Mizzle" className="footer-logo" />
        </div>
        <div className="footer-right">
          <p className="footer-text">
            &copy; 2025 Mizzle. Todos os direitos reservados.
          </p>
          <a
            href="https://instagram.com/mizzle.app"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-instagram"
          >
            <svg
              className="footer-instagram-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Z"
                fill="currentColor"
              />
              <path
                d="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
                fill="currentColor"
              />
              <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
            @mizzle.app
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
