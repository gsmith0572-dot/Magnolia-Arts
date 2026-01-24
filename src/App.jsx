import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ConstructionBanner from './components/ConstructionBanner';
import HomePage from './pages/HomePage';
import { ClayStudioPage, PotteryPage, PaintingPage, MiscPage, KidsPage, PartiesPage } from './pages/DetailPages';
import { MapPin, Clock, Mail, Instagram, Facebook } from 'lucide-react';

/* ScrollToTop component to ensure pages start at top */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const Footer = () => (
  <footer id="contact" style={{ backgroundColor: '#1d353f', color: 'white', padding: '5rem 0 3rem 0' }}>
    <div className="container">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between' }}>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1.5rem' }}>
            {/* Inverting colors to make the black text white for the dark footer */}
            <img src="/images/logo_processed.png" alt="Logo" style={{ height: '100px', filter: 'invert(1)' }} />
            <h3 style={{ fontSize: '1.8rem', color: 'var(--color-light)', fontFamily: 'var(--font-heading)', margin: 0 }}>
              Magnolia <span style={{ color: 'var(--color-secondary)' }}>Arts Studio</span>
            </h3>
          </div>
          <p style={{ opacity: 0.8, lineHeight: '1.8' }}>
            A studio for every artist. From first-time painters to expert potters, we provide the space and tools for your imagination to bloom.
          </p>
        </div>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--color-accent)' }}>Contact Us</h4>
          <p style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}><MapPin size={20} color="var(--color-secondary)" /> 5 East Franklin Street, Natchez, MS 39120</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}><Clock size={20} color="var(--color-secondary)" /> (601) 443-3388</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}><Mail size={20} color="var(--color-secondary)" /> Liz@magnoliaartsstudio.com</p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            {/* Instagram removed as requested */}
            <a href="https://www.facebook.com/profile.php?id=61583524312548&rdid=6FkVEp139GkUzpx8&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Gs2QDYdgn%2F" target="_blank" rel="noreferrer" style={{ color: 'white', background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '50%' }}><Facebook size={20} /></a>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--color-accent)' }}>Hours of Operation</h4>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}><Clock size={16} /> Mon - Fri: 11:00 AM - 3:00 PM & 5:00 PM - 8:00 PM</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}><Clock size={16} /> Sat & Sun: By Appointment Only</p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4rem', paddingTop: '2rem', textAlign: 'center', opacity: 0.8, fontSize: '0.9rem' }}>
        <p style={{ marginBottom: '1rem' }}>&copy; 2026 Magnolia Arts Studio. All rights reserved.</p>
        <p>
          Powered by{' '}
          <a
            href="https://klickifyagency.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--color-secondary)',
              textDecoration: 'none',
              fontWeight: 700
            }}
          >
            Klickify Agency™
          </a>
        </p>
      </div>
    </div>
  </footer>
);


function App() {
  return (
    <Router>
      <ScrollToTop />
      <div>
        <ConstructionBanner />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/clay-studio" element={<ClayStudioPage />} />
          <Route path="/pottery" element={<PotteryPage />} />
          <Route path="/painting" element={<PaintingPage />} />
          <Route path="/misc-classes" element={<MiscPage />} />
          <Route path="/kids-studio" element={<KidsPage />} />
          <Route path="/parties" element={<PartiesPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
