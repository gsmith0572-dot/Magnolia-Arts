import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm" style={{ position: 'sticky', top: 0, width: '100%', zIndex: 1000, backgroundColor: 'rgba(255,255,255,0.98)', borderBottom: '1px solid #eee' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '110px' }}>
                    <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img src="/images/logo_final_original.png" alt="Magnolia Arts Studio" style={{ height: '80px', objectFit: 'contain' }} />
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden-mobile" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        {['Home', 'Contact'].map((item) => (
                            <a key={item} href={item === 'Home' ? '/' : '#contact'} style={{ fontWeight: 600, color: 'var(--color-dark)', textDecoration: 'none', fontSize: '1.1rem' }}>
                                {item}
                            </a>
                        ))}
                        <a href="https://calendar.google.com/calendar/embed?src=magnoliaartstudio1%40gmail.com" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.8rem 1.6rem', fontSize: '1rem' }}>Book Classes</a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-only-btn"
                        onClick={() => setIsOpen(!isOpen)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-dark)' }}
                    >
                        {isOpen ? <X size={32} /> : <Menu size={32} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        position: 'fixed',
                        top: '110px',
                        left: 0,
                        right: 0,
                        backgroundColor: 'white',
                        padding: '2rem',
                        zIndex: 999,
                        borderBottom: '1px solid #eee',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
                        {['Home', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={item === 'Home' ? '/' : '#contact'}
                                onClick={() => setIsOpen(false)}
                                style={{ fontWeight: 600, color: 'var(--color-dark)', textDecoration: 'none', fontSize: '1.4rem' }}
                            >
                                {item}
                            </a>
                        ))}
                        <a href="https://calendar.google.com/calendar/embed?src=magnoliaartstudio1%40gmail.com" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%', textAlign: 'center', marginTop: '1rem' }}>Book Classes</a>
                    </div>
                </motion.div>
            )}
        </>
    );
};

export default Navbar;
