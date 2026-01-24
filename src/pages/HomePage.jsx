import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => (
    <header style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/images/hero.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center'
    }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                style={{ marginBottom: '0.5rem' }}
            >
                {/* Using CSS multiply/screen to handle logo transparency if it has background */}
                <img
                    src="/images/logo_final.png"
                    alt="Magnolia Arts Studio"
                    style={{ height: '220px', filter: 'brightness(1.2) contrast(1.2)' }}
                />
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ fontSize: '1.4rem', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem auto', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
            >
                A creative sanctuary for Pottery, Painting, and Fine Arts.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <a href="#classes" className="btn btn-primary" style={{ marginRight: '1rem', fontSize: '1.2rem', padding: '1rem 2rem' }}>Explore Classes</a>
            </motion.div>
        </div>
    </header>
);

const Section = ({ title, children, id, bgString }) => (
    <section id={id} className="section-padding" style={{ background: bgString || 'transparent' }}>
        <div className="container">
            <h2 className="text-center" style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--color-dark)' }}>{title}</h2>
            <div style={{ width: '80px', height: '4px', backgroundColor: 'var(--color-secondary)', margin: '0 auto 4rem auto' }}></div>
            {children}
        </div>
    </section>
);

const Card = ({ image, title, description, badge, link }) => (
    <motion.div
        whileHover={{ y: -8 }}
        style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column'
        }}
    >
        <div style={{ height: '240px', overflow: 'hidden' }}>
            <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
            {badge && <span style={{ width: 'fit-content', backgroundColor: 'var(--color-accent)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '1rem', display: 'inline-block' }}>{badge}</span>}
            <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', color: 'var(--color-dark)' }}>{title}</h3>
            <p style={{ color: '#555', marginBottom: '1.5rem', lineHeight: '1.5', flex: 1 }}>{description}</p>
            <Link to={link || "#"} className="btn" style={{ textAlign: 'center' }}>Learn More</Link>
        </div>
    </motion.div>
);

const HomePage = () => {
    return (
        <div>
            <Hero />

            {/* Paint Your Own Pottery - Moved here as requested */}
            <Section id="pottery" title="Paint Your Own Pottery" bgString="var(--color-light)">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ flex: 1, minWidth: '280px' }}>
                        <img src="/images/shop.png" alt="PYOP" style={{ borderRadius: '24px', width: '100%', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: '280px' }}>
                        <h3 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Create. Paint. Enjoy.</h3>
                        <p style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: '#555' }}>
                            Walk in anytime to choose from our wide selection of ready-to-paint pottery. Whether it's a mug for your morning coffee or a plate for a loved one, we provide the paint, brushes, and glazing.
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', minWidth: '140px' }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--color-secondary)' }}></div> No Appointment Needed</div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', minWidth: '140px' }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--color-secondary)' }}></div> All Ages Welcome</div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', minWidth: '140px' }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--color-secondary)' }}></div> Kiln Fired On-Site</div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', minWidth: '140px' }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--color-secondary)' }}></div> Hundreds of Pieces</div>
                        </div>
                        <Link to="/pottery" className="btn btn-primary">Learn More</Link>
                    </div>
                </div>
            </Section>

            <Section id="classes" title="Our Studios & Classes">
                <p className="text-center" style={{ maxWidth: '700px', margin: '-2rem auto 4rem auto', fontSize: '1.2rem', color: '#666' }}>
                    We are more than just pottery. Explore our dedicated studios for every type of artist.
                </p>
                <div className="grid-3">
                    <Card
                        title="The Clay Studio"
                        image="/images/pottery.png"
                        badge="Pottery Fundamentals"
                        description="Master the wheel or learn hand-building techniques. We offer adult wheel classes, clay fundamentals, and open studio memberships using simplified language for everyone."
                        link="/clay-studio"
                    />
                    <Card
                        title="Paint Your Own Pottery"
                        image="/images/sewing.png"
                        badge="Open Studio"
                        description="Our walk-in studio for painting pre-made pottery pieces. Fun for all ages!"
                        link="/pottery"
                    />
                    <Card
                        title="Painting Studio"
                        image="/images/painting.png"
                        badge="Canvas & Acrylics"
                        description="Girls night out, Sip and Paint, or Birthday Parties! Join our guided painting sessions."
                        link="/painting"
                    />
                    <Card
                        title="Miscellaneous Classes"
                        image="/images/jewelry.png"
                        badge="Workshops"
                        description="Various artistic activities and workshops. Something new to try every month!"
                        link="/misc-classes"
                    />
                    <Card
                        title="Kid's Creative Studio"
                        image="/images/kids.png"
                        badge="Ages 6-17"
                        description="Everything for the young artist! Weekly art classes, Homeschool programs, and camps."
                        link="/kids-studio"
                    />
                    <Card
                        title="Parties"
                        image="/images/hero.png"
                        badge="All Ages"
                        description="Birthday parties, private events, and more. Celebrate creatively with us!"
                        link="/parties"
                    />
                </div>
            </Section>

            {/* Membership & Groups */}
            <section className="section-padding" style={{ backgroundColor: 'var(--color-dark)', color: 'white' }}>
                <div className="container text-center">
                    <h2 style={{ color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Join the Community</h2>
                    <p style={{ marginBottom: '4rem', opacity: 0.8 }}>Become a member or host your next event with us.</p>

                    <div className="grid-3" style={{ textAlign: 'left' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--color-accent)' }}>Membership Program</h3>
                            <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                Unlock unlimited creativity. Our membership now covers <strong>all arts</strong>. Get access to pottery wheels, easels, and receive grand discounts on workshops.
                            </p>
                            <a href="#" style={{ color: 'white', textDecoration: 'underline' }}>View Plans →</a>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--color-secondary)' }}>Group Events</h3>
                            <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                Celebrate creatively! Perfect for private parties, birthdays, bridal showers, and corporate team building. We customize the project to your group.
                            </p>
                            <a href="#" style={{ color: 'white', textDecoration: 'underline' }}>Book an Event →</a>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Gift Shop & Local Art</h3>
                            <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                We feature beautiful finished products created by our talented local artists. Come find a unique gift for any occasion!
                            </p>
                            <a href="#" style={{ color: 'white', textDecoration: 'underline' }}>Visit Shop →</a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
