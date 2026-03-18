import React, { useState } from 'react';

interface EntryModalProps {
  onProceed: (data: { branch: string; orderType: string; lang: string }) => void;
  onSkip: () => void;
}

const EntryModal: React.FC<EntryModalProps> = ({ onProceed, onSkip }) => {
  const [branch, setBranch] = useState('Downtown');
  const [orderType, setOrderType] = useState('Dine-in');
  const [lang, setLang] = useState('EN');

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Welcome to DineQ</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Select your preferences to start ordering</p>
        </div>

        <div className="modal-section">
          <label>Branch</label>
          <div className="modal-options">
            {['Downtown', 'Mall', 'Beachside'].map(b => (
              <button
                key={b}
                className={`option-btn ${branch === b ? 'active' : ''}`}
                onClick={() => setBranch(b)}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <label>Order Type</label>
          <div className="modal-options">
            {['Dine-in', 'Pickup', 'Delivery'].map(t => (
              <button
                key={t}
                className={`option-btn ${orderType === t ? 'active' : ''}`}
                onClick={() => setOrderType(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <label>Language</label>
          <div className="modal-options" style={{ maxWidth: '200px' }}>
            {['EN', 'AR'].map(l => (
              <button
                key={l}
                className={`option-btn ${lang === l ? 'active' : ''}`}
                onClick={() => setLang(l)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onSkip}>Skip</button>
          <button className="btn-primary" onClick={() => onProceed({ branch, orderType, lang })}>Proceed</button>
        </div>
      </div>
    </div>
  );
};

export default EntryModal;
