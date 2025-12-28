import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '1rem', borderTop: '1px solid #ddd', textAlign: 'center', marginTop: '2rem' }}>
      <p>&copy; {new Date().getFullYear()} Gamified CV. Built with React & Vite.</p>
    </footer>
  );
};

export default Footer;
