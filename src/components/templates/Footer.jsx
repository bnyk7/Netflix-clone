import React from 'react';
import FooterColumn from '../molecules/FooterColumn';
import { mockData } from '../../data/mockData';

const Footer = () => (
  <footer style={{
    backgroundColor: '#000',
    padding: '60px 60px 40px',
    borderTop: '8px solid #222'
  }}>
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
      gap: '40px',
      marginBottom: '40px'
    }}>
      <FooterColumn 
        title="Questions? Contact us." 
        links={mockData.footerLinks[0]} 
      />
      <FooterColumn links={mockData.footerLinks[1]} />
      <FooterColumn links={mockData.footerLinks[2]} />
    </div>
    <div style={{ borderTop: '1px solid #333', paddingTop: '20px' }}>
      <p style={{ color: '#757575', fontSize: '11px', margin: 0 }}>
        © 2024 Netflix Clone. This is a demo application.
      </p>
    </div>
  </footer>
);

export default Footer;