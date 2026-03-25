import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const layoutStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#ffffff'
  };

  const footerStyle = {
    padding: '30px 20px',
    backgroundColor: '#f8f9fa',
    borderTop: '1px solid #e9ecef',
    color: '#666',
    textAlign: 'center',
    fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
    marginTop: 'auto'
  };

  const footerContentStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const footerLinksStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: 'clamp(15px, 3vw, 30px)',
    marginBottom: '15px',
    flexWrap: 'wrap'
  };

  const footerLinkStyle = {
    color: '#007bff',
    textDecoration: 'none',
    transition: 'color 0.3s',
    cursor: 'pointer'
  };

  return (
    <Router>
      <div style={layoutStyle}>
        <Navbar />
        
        <main style={{ flex: 1, paddingTop: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer style={footerStyle}>
          <div style={footerContentStyle}>
            <div style={footerLinksStyle}>
              <a href="https://github.com/lebouteillernathan" target="_blank" rel="noopener noreferrer" style={footerLinkStyle}>GitHub</a>
              <span style={{ color: '#ddd' }}>•</span>
              <a href="https://www.linkedin.com/in/nathan-lebouteiller-b428bb294" target="_blank" rel="noopener noreferrer" style={footerLinkStyle}>LinkedIn</a>
              <span style={{ color: '#ddd' }}>•</span>
              <a href="mailto:contact@example.com" style={footerLinkStyle}>Email</a>
            </div>
            <p style={{ margin: '0', color: '#999' }}>
              &copy; 2026 Nathan Lebouteiller - BUT MMI Normandie
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;