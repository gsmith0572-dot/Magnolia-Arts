import React from 'react';

const PageTemplate = ({ title, description, image }) => (
    <div className="container" style={{ padding: '4rem 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem', color: 'var(--color-dark)' }}>{title}</h1>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
                <img src={image} alt={title} style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
            </div>
            <div style={{ flex: 1, minWidth: '300px' }}>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '2rem', color: '#555' }}>
                    {description}
                </p>
                <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSc-hLwTXZOgZT5Wem0wGewlKTX54theXBaiNQ3uyzqAFEwtdw/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}
                >
                    Book Now
                </a>
            </div>
        </div>
    </div>
);

export const ClayStudioPage = () => (
    <PageTemplate
        title="The Clay Studio"
        description="Welcome to The Clay Studio! Whether you are a beginner looking to get your hands dirty or an experienced potter wanting to refine your skills, we have a spot for you. We offer adult wheel classes, hand-building fundamentals, and open studio memberships. Join our community and create something beautiful."
        image="/images/pottery.png"
    />
);

export const PotteryPage = () => (
    <PageTemplate
        title="Paint Your Own Pottery"
        description="Our most popular activity! Walk in anytime and choose from hundreds of ready-to-paint ceramic pieces. We provide all the supplies, including paints, brushes, and glazing. It's perfect for gifts, dates, or just a relaxing afternoon. No appointment needed!"
        image="/images/shop.png"
    />
);

export const PaintingPage = () => (
    <PageTemplate
        title="Painting Studio"
        description="Unleash your inner artist in our Painting Studio. We host 'Girls Night Out', 'Sip and Paint' events, and birthday parties. Our guided sessions make it easy for anyone to create a masterpiece on canvas. Check our calendar for upcoming events!"
        image="/images/painting.png"
    />
);

export const MiscPage = () => (
    <PageTemplate
        title="Miscellaneous Classes"
        description="Explore a variety of artistic mediums! From jewelry making to mixed media collages, we offer rotating workshops that let you try something new. We also have 3 classrooms available for rent if you are a local artist looking to teach your own classes."
        image="/images/jewelry.png"
    />
);

export const KidsPage = () => (
    <PageTemplate
        title="Kid's Creative Studio"
        description="A space designed just for kids ages 6-17! We offer after-school art programs, homeschool art curriculum, and summer camps. Let your child explore their creativity in a fun and supportive environment."
        image="/images/kids.png"
    />
);

export const PartiesPage = () => (
    <PageTemplate
        title="Parties & Events"
        description="Celebrate with us! We offer custom art parties for birthdays, team building, bridal showers, and more. Choose from pottery painting, canvas painting, or clay sculpting. We handle the mess, you handle the fun!"
        image="/images/hero.png"
    />
);
