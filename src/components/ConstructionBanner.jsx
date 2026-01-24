import React from 'react';
import { Facebook } from 'lucide-react';

const ConstructionBanner = () => {
    return (
        <div style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <p style={{ fontWeight: 'bold', marginBottom: '5px', fontSize: '1.1rem' }}>
                    🚧 We’re Updating Our Website 🚧
                </p>
                <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '8px' }}>
                    Our website is currently being updated to bring you the latest improvements, news, and updates from our studio.
                </p>
                <p style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', flexWrap: 'wrap' }}>
                    👉 For the most up-to-date information, please visit our Facebook page:
                    <a
                        href="https://www.facebook.com/profile.php?id=61583524312548&rdid=6FkVEp139GkUzpx8&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Gs2QDYdgn%2F"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'white', textDecoration: 'underline', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                        <Facebook size={14} /> Facebook Page
                    </a>
                </p>
            </div>
        </div>
    );
};

export default ConstructionBanner;
