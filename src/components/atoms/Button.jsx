import React from 'react';

const Button = ({ variant = 'primary', size = 'medium', icon, children, onClick, style, ...props }) => {
  const baseStyle = {
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s ease',
    ...style
  };

  const variants = {
    primary: {
      backgroundColor: 'white',
      color: 'black',
      hoverColor: '#e6e6e6'
    },
    secondary: {
      backgroundColor: 'rgba(109, 109, 110, 0.7)',
      color: 'white',
      hoverColor: 'rgba(109, 109, 110, 0.4)'
    },
    icon: {
      backgroundColor: 'rgba(109, 109, 110, 0.7)',
      color: 'white',
      border: '2px solid rgba(255, 255, 255, 0.5)',
      borderRadius: '50%',
      hoverColor: 'rgba(109, 109, 110, 0.4)'
    }
  };

  const sizes = {
    small: { padding: '8px 16px', fontSize: '14px' },
    medium: { padding: '12px 32px', fontSize: '16px' },
    icon: { padding: '12px', fontSize: '16px' }
  };

  const currentVariant = variants[variant];
  const currentSize = sizes[size];

  return (
    <button 
      style={{ 
        ...baseStyle, 
        ...currentSize,
        backgroundColor: currentVariant.backgroundColor, 
        color: currentVariant.color,
        border: currentVariant.border || 'none'
      }}
      onMouseEnter={(e) => e.target.style.backgroundColor = currentVariant.hoverColor}
      onMouseLeave={(e) => e.target.style.backgroundColor = currentVariant.backgroundColor}
      onClick={onClick}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
};

export default Button;