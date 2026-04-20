import React from 'react';

function AppFooter({ onOpenLegal }) {
  return (
    <footer className="app-footer">
      <div className="footer-top-row">
        <div className="footer-brand-wrap">
          <div className="footer-brand">Movie Ticket Book</div>
          <p>Book shows instantly across your city.</p>
        </div>

        <nav className="footer-links" aria-label="Footer links">
          <button type="button" onClick={() => onOpenLegal('terms')}>Terms & Conditions</button>
          <button type="button" onClick={() => onOpenLegal('privacy')}>Privacy Policy</button>
          <button type="button" onClick={() => onOpenLegal('contact')}>Contact Us</button>
          <button type="button" onClick={() => onOpenLegal('events')}>List your events</button>
        </nav>
      </div>

      <div className="footer-bottom-row">
        <p>
          By accessing this page, you confirm that you have read and agreed to our platform terms, privacy policy,
          cookie policy, and content guidelines.
        </p>

        <div className="footer-socials" aria-label="Social links">
          <a href="#" aria-label="WhatsApp">WA</a>
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="X">X</a>
          <a href="#" aria-label="YouTube">YT</a>
        </div>
      </div>
    </footer>
  );
}

export default AppFooter;
