// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TextForm from './components/TextForm';
import About from './components/About';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // Default theme (custom color)
  const [themeColor, setThemeColor] = useState('#0d6efd'); // Default blue
  const [bgColor, setBgColor] = useState('#e0f7fa');         // Default light background

  const appStyle = {
    backgroundColor: bgColor,
    color: themeColor,
    minHeight: '100vh',
    transition: 'all 0.3s ease',
  };

  return (
    <Router>
      <div style={appStyle}>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#ffffff' }}>
          <div className="container-fluid">
            <Link className="navbar-brand" to="/" style={{ color: themeColor }}>BCS</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/" style={{ color: themeColor }}>Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about" style={{ color: themeColor }}>About</Link>
                </li>
              </ul>

              {/* Color Picker */}
              <div className="d-flex align-items-center">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  title="Pick background color"
                  style={{ width: '40px', height: '30px', border: 'none', cursor: 'pointer' }}
                />
                <input
                  type="color"
                  value={themeColor}
                  onChange={(e) => setThemeColor(e.target.value)}
                  title="Pick text/button color"
                  style={{ width: '40px', height: '30px', border: 'none', cursor: 'pointer', marginLeft: '10px' }}
                />
              </div>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <div className="container my-3">
          <Routes>
            <Route path="/" element={<TextForm theme={{ background: bgColor, color: themeColor, card: '#ffffff' }} />} />
            <Route path="/about" element={<About theme={{ background: bgColor, color: themeColor, card: '#ffffff' }} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
