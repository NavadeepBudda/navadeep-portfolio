import React from 'react';

const Section = ({ id, title, children }) => {
    return (
        <section id={id} className="content-section" style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h2>
            <div style={{ fontSize: '1rem', textAlign: 'justify' }}>
                {children}
            </div>
        </section>
    );
};

export default Section;
