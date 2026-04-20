import React from 'react';

function LegalModal({ content, onClose }) {
  if (!content) return null;

  return (
    <div className="legal-modal-overlay" onClick={onClose}>
      <section className="legal-modal" onClick={(event) => event.stopPropagation()}>
        <div className="legal-modal-header">
          <h3>{content.title}</h3>
          <button type="button" onClick={onClose} aria-label="Close legal popup">×</button>
        </div>
        <p>{content.body}</p>
      </section>
    </div>
  );
}

export default LegalModal;
