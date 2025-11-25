// src/components/Alert.js
import React from 'react';

export default function Alert({ message, theme }) {
  if (!message) return null;

  const style = {
    backgroundColor: theme.color,
    color: theme.card,
    borderRadius: '8px',
    marginBottom: '1rem',
    padding: '0.75rem 1rem',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
  };

  return (
    <div style={style} role="alert">
      {message}
    </div>
  );
}
