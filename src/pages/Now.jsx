import React from 'react';
import Header from '../components/Header';

const Now = () => {
    return (
        <div className="container">
            <Header activePage="now" />

            <h1 style={{ fontSize: '3rem', marginTop: '1rem', marginBottom: '2rem' }}>Now</h1>

            <p style={{ fontSize: '0.9rem', marginBottom: '2rem' }}>Last updated: July 13, 2025</p>

            <p>Right now, I'm:</p>

            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', lineHeight: '1.7' }}>
                <li>
                    Reading laws and writing laws (<a href="#" style={{ color: '#cc0000' }}>email me</a> if you have a good idea for a law)
                </li>
                <li>
                    Reading books, including:
                    <ul style={{ listStyle: 'circle', paddingLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                        <li><span style={{ color: '#cc0000' }}>The Power Broker</span>,</li>
                        <li><span style={{ color: '#cc0000' }}>Tales from the Sausage Factory</span>,</li>
                        <li><span style={{ color: '#cc0000' }}>Arms and Influence</span>, and</li>
                        <li><span style={{ color: '#cc0000' }}>The Lever of Riches</span>.</li>
                    </ul>
                </li>
                <li>
                    Experimenting with chocolate chip cookie recipes (TBD whether using broken chocolate bars instead of chips improves anything),
                </li>
                <li>
                    Running a lot,
                </li>
                <li>
                    Hosting some <i>fire</i> fucking brunches with my roommates,
                </li>
                <li>
                    Finding cool concerts under bridges, and
                </li>
                <li>
                    Trying to meet as many cool new people as I can (if you're here, you're probably one of them — <a href="#" style={{ color: '#cc0000' }}>say hi</a>!
                </li>
            </ul>

            <p style={{ marginTop: '2rem' }}>
                This month's spotify playlist is <a href="#" style={{ color: '#cc0000' }}>here</a>, but you can see the most recent song I've listened to below (might take a sec to load):
            </p>

            <div style={{ marginTop: '1rem', backgroundColor: '#000', borderRadius: '12px', padding: '1rem', maxWidth: '400px', marginInline: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '150px' }}>
                {/* Placeholder for Spotify Embed as shown in image */}
                <div style={{ color: 'white', textAlign: 'center' }}>
                    [Spotify Embed Placeholder]
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#888' }}>Long Sardine x Mr. Brights...</span>
                </div>
            </div>

            <div style={{ height: '3rem' }}></div>
        </div>
    );
};

export default Now;
