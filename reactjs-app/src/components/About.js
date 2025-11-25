// src/components/About.js
import React from 'react';
import { Accordion, Card, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function About({ mode }) {
  const cardStyle = {
    backgroundColor: mode === 'dark' ? '#1e1e1e' : '#f8f9fa',
    color: mode === 'dark' ? '#fff' : '#000',
    borderRadius: '10px',
    marginBottom: '15px',
  };

  return (
    <div style={{ padding: '2rem', minHeight: '80vh', backgroundColor: mode === 'dark' ? '#121212' : '#fff', color: mode === 'dark' ? '#fff' : '#000' }}>
      <h2 className="text-center mb-4" style={{ color: mode === 'dark' ? '#00e676' : '#007bff' }}>About TextUtils 📝</h2>

      <p className="lead text-center mb-5">
        <strong>TextUtils</strong> is a React app to analyze your text. You can convert text, clear it, and view statistics like word count, character count, and estimated reading time.
      </p>

      <Accordion defaultActiveKey="0" flush>
        <Accordion.Item eventKey="0" style={cardStyle}>
          <Accordion.Header>Item #1: Text Conversion 🔤</Accordion.Header>
          <Accordion.Body>
            Convert your text to <strong>UPPERCASE</strong> or <strong>lowercase</strong> with a single click.
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1" style={cardStyle}>
          <Accordion.Header>Item #2: Clear & Preview ✨</Accordion.Header>
          <Accordion.Body>
            Easily <strong>clear your text</strong> or preview it before copying.
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="2" style={cardStyle}>
          <Accordion.Header>Item #3: Text Statistics 📊</Accordion.Header>
          <Accordion.Body>
            Get instant statistics like <strong>word count</strong>, <strong>character count</strong>, and <strong>reading time</strong>.
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      <Card style={{ ...cardStyle, maxWidth: '400px', margin: 'auto', marginTop: '2rem', textAlign: 'center' }}>
        <Card.Body>
          <Card.Title style={{ color: '#00e676' }}>Author 👩‍💻</Card.Title>
          <Card.Text>Developed by <strong>Mohini Pasi</strong></Card.Text>
          <Button variant={mode === 'dark' ? 'success' : 'primary'} onClick={() => alert('Contact Mohini Pasi')}>Contact</Button>
        </Card.Body>
      </Card>
    </div>
  );
}
