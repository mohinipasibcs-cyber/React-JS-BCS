// src/components/TextForm.js
import React, { useState } from 'react';
import Alert from './Alert';

export default function TextForm({ theme }) {
  const [text, setText] = useState("");
  const [alert, setAlert] = useState("");

  const showAlert = (message) => {
    setAlert(message);
    setTimeout(() => setAlert(""), 2000);
  };

  const handleUpperCase = () => {
    setText(text.toUpperCase());
    showAlert("Converted to UPPERCASE!");
  };

  const handleLowerCase = () => {
    setText(text.toLowerCase());
    showAlert("Converted to lowercase!");
  };

  const handleClearText = () => {
    setText("");
    showAlert("Text cleared!");
  };

  const handleOnChange = (event) => setText(event.target.value);

  const wordCount = text.split(/\s+/).filter((word) => word.length !== 0).length;
  const charCount = text.length;
  const readingTime = (wordCount * 0.008).toFixed(2);

  const containerStyle = {
    minHeight: '90vh',
    padding: '2rem',
    backgroundColor: theme.background,
    color: theme.color,
    transition: 'all 0.3s ease',
  };

  const cardStyle = {
    borderRadius: '15px',
    padding: '1rem',
    marginBottom: '1rem',
    backgroundColor: theme.card,
    color: theme.color,
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  };

  const textAreaStyle = {
    backgroundColor: theme.card,
    color: theme.color,
    border: `1px solid ${theme.color}`,
  };

  return (
    <div style={containerStyle}>
      <h2 className="text-center mb-4" style={{ color: theme.color }}>
        BCS Analyzer ✍️
      </h2>

      {/* Alert */}
      <Alert message={alert} theme={theme} />

      {/* Textarea */}
      <div style={cardStyle}>
        <h5>Enter your text:</h5>
        <textarea
          className="form-control"
          style={textAreaStyle}
          rows="6"
          value={text}
          onChange={handleOnChange}
          placeholder="Start typing..."
        ></textarea>
      </div>

      {/* Buttons */}
      <div className="mb-4">
        <button className="btn btn-primary mx-1 my-1" onClick={handleUpperCase}>UPPERCASE</button>
        <button className="btn btn-primary mx-1 my-1" onClick={handleLowerCase}>lowercase</button>
        <button className="btn btn-primary mx-1 my-1" onClick={handleClearText}>CLEAR TEXT</button>
      </div>

      {/* Summary */}
      <div style={cardStyle}>
        <h5 style={{ color: theme.color }}>Text Summary 📊</h5>
        <p><strong>{wordCount}</strong> words</p>
        <p><strong>{charCount}</strong> characters</p>
        <p><strong>{readingTime}</strong> minutes read</p>
      </div>

      {/* Preview */}
      <div style={cardStyle}>
        <h5 style={{ color: theme.color }}>Preview 👀</h5>
        <p style={{ minHeight: '50px' }}>{text.length > 0 ? text : "Nothing to preview ..."}</p>
      </div>
    </div>
  );
}
