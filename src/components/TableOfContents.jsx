import React from 'react';

const TableOfContents = () => {
    return (
        <section className="toc-section" style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Contents</h2>
            <ol style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '1.8' }}>
                <li><span style={{ color: '#000' }}>1. </span><a href="#now" style={{ color: '#cc0000' }}>I. What am I working on right now?</a></li>
                <li><span style={{ color: '#000' }}>2. </span><a href="#writing" style={{ color: '#cc0000' }}>II. Writing</a></li>
                <li><span style={{ color: '#000' }}>3. </span><a href="#crosswords" style={{ color: '#cc0000' }}>III. Crosswords</a></li>
                <li><span style={{ color: '#000' }}>4. </span><a href="#socials" style={{ color: '#cc0000' }}>IV. Socials & Contact Info</a></li>
                <li><span style={{ color: '#000' }}>5. </span><a href="#feedback" style={{ color: '#cc0000' }}>V. Anonymous Feedback</a></li>
            </ol>
        </section>
    );
};

export default TableOfContents;
