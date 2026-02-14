import React from 'react';
import { FaAward } from 'react-icons/fa';

const CertBadge = ({ title, issuer, date, link }) => {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="cert-badge" style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      backgroundColor: 'white',
      borderRadius: 'var(--border-radius)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      border: '1px solid #e2e8f0',
      transition: 'transform 0.2s, box-shadow 0.2s',
      textDecoration: 'none',
      color: 'inherit'
    }}>
      <div style={{ color: 'var(--primary-color)', fontSize: '2rem' }}>
        <FaAward />
      </div>
      <div>
        <h4 style={{ margin: 0, fontSize: '1rem' }}>{title}</h4>
        <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b' }}>{issuer}</p>
        {date && <p style={{ margin: 0, fontSize: '0.75rem', color: '#94a3b8' }}>{date}</p>}
      </div>
    </a>
  );
};

export default CertBadge;
