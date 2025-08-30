import React from 'react';

const FooterColumn = ({ title, links }) => (
  <div>
    {title && (
      <h4 style={{ color: '#757575', marginBottom: '16px', fontSize: '14px' }}>
        {title}
      </h4>
    )}
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {links.map((link) => (
        <a 
          key={link} 
          href="#" 
          style={{ 
            color: '#757575', 
            textDecoration: 'none', 
            fontSize: '13px',
            transition: 'color 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.color = '#999'}
          onMouseLeave={(e) => e.target.style.color = '#757575'}
        >
          {link}
        </a>
      ))}
    </div>
  </div>
);

export default FooterColumn;