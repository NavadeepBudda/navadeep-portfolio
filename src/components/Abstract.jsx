import React from 'react';

const Abstract = () => {
    return (
        <section className="abstract-section" style={{ marginBottom: '4rem', fontSize: '0.95rem' }}>
            <h3 className="text-center" style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Abstract</h3>

            <p style={{ textAlign: 'justify' }}>
                Hi! I'm Henry. I'm a legislative aide for NY Assembly member Alex Bores, where I focus on emerging technology policy.<sup style={{ color: '#cc0000', cursor: 'pointer' }}>1</sup> Before this, I interned for Seb Krier's frontier AI governance team at <a href="#">Google DeepMind</a>. I graduated from the University of Chicago in June 2023 with degrees in data science and philosophy, where I ran a few clubs, TAed more than I should've, and researched the intersection of AI and policy for <a href="#">Professor Jens Ludwig</a> and (separately) UChicago's <a href="#">XLab</a>. If you're interested in a more substantial resume, you can click <a href="#">here</a> or check my LinkedIn in the <a href="#">Socials</a> section below.
            </p>

            <div style={{ position: 'absolute', right: '1rem', top: '250px', fontSize: '0.7rem', width: '150px' }} className="footnote">

            </div>

            <p style={{ textAlign: 'center', marginTop: '2rem', fontStyle: 'italic', color: '#444' }}>
                I haven't signed any contracts whose existence I'm not allowed to mention.
            </p>

            <div className="subscribe-section" style={{ textAlign: 'center', marginTop: '3rem' }}>
                <p style={{ marginBottom: '0.5rem' }}>If you like my posts, get new ones emailed to you:</p>
                <form style={{ display: 'flex', justifyContent: 'center', gap: '5px' }}>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        style={{
                            padding: '4px 8px',
                            border: '1px solid #ccc',
                            borderRadius: '3px',
                            fontFamily: 'inherit',
                            fontSize: '0.9rem'
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            backgroundColor: '#990000',
                            color: 'white',
                            border: 'none',
                            padding: '4px 12px',
                            borderRadius: '3px',
                            fontFamily: 'inherit',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        subscribe
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Abstract;
