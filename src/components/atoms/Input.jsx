import React from 'react';

const Input = ({ placeholder, value, onChange, icon, style, ...props }) => (
  <div style={{ position: 'relative', ...style }}>
    {icon && (
      <div style={{ 
        position: 'absolute', 
        left: '12px', 
        top: '50%', 
        transform: 'translateY(-50%)',
        color: '#999',
        pointerEvents: 'none'
      }}>
        {icon}
      </div>
    )}
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        border: '1px solid rgba(255, 255, 255, 0.85)',
        borderRadius: '4px',
        padding: icon ? '8px 12px 8px 40px' : '8px 12px',
        color: 'white',
        fontSize: '14px',
        width: '100%',
        outline: 'none'
      }}
      {...props}
    />
  </div>
);

export default Input;