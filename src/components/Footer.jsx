import React from 'react';
import { ArrowUp, Code } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Left Side: Brand Logo & Copyright */}
        <div className="footer-brand">
          <Code size={16} className="footer-brand-icon" />
          <span className="footer-brand-name">AJAI L</span>
          <span className="footer-divider-text">|</span>
          <span className="footer-copyright">© {currentYear} All Rights Reserved</span>
        </div>

        {/* Center Side: Stack Notice */}
        <div className="footer-stack">
          Built with{' '}
          <span className="footer-stack-item">React</span>
          {', '}
          <span className="footer-stack-item">Vanilla CSS</span>
          {' & '}
          <span className="footer-stack-item">Framer Motion</span>
        </div>

        {/* Right Side: Scroll to top */}
        <div>
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="footer-scroll-top"
          >
            <span>Top</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
