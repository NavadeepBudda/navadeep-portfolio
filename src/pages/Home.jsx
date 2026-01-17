import React from 'react';
import Header from '../components/Header';
import Abstract from '../components/Abstract';
import TableOfContents from '../components/TableOfContents';
import Section from '../components/Section';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="container">
            <Header activePage="home" />

            {/* Abstract Section */}
            <div style={{ position: 'relative' }}>
                <Abstract />
                <div className="sidenote" style={{ top: '40px' }}>
                    <sup style={{ color: '#cc0000', marginRight: '2px' }}>1</sup>
                    I'm also a footnote enthusiast.
                </div>
            </div>

            <TableOfContents />

            <Section id="now" title="I. What am I working on right now?">
                Check out my <a href="/now">now</a> page!
            </Section>

            <Section id="writing" title="II. Writing">
                <p style={{ margin: 0 }}>
                    I've started to write enough that I can't fit everything on my main page! Find everything I've uploaded here on my <a href="#">writing</a> page. That said, if you like <a href="#">AI policy writing</a>, <a href="#">link-posts</a>, and the <a href="#">occasional data visualization</a>, you're in the right place.
                </p>
            </Section>

            <Section id="crosswords" title="III. Crosswords">
                <p style={{ marginTop: 0 }}>
                    I make crossword puzzles! You can solve some of them in the <a href="#" style={{ fontStyle: 'italic' }}>New York Times</a> and the <a href="#" style={{ fontStyle: 'italic' }}>Chicago Maroon</a>.
                </p>
                <p>
                    I'll also publish puzzles <a href="#">on this page</a> — expect more once I've graduated and can no longer send non-NYT grids to the <i>Maroon</i>.
                </p>
            </Section>

            <Section id="socials" title="IV. Social Media & Contact Info">
                <p style={{ marginTop: 0 }}>
                    I'm on BlueSky at <a href="#">@henryjosephson.com</a> and LinkedIn <a href="#">here</a>. I haven't full-on deleted <a href="#">my twitter</a> yet, but I only used it to lurk, anyway.
                </p>
                <p>
                    I'm not sure if github counts as a social network, but you can find mine at <a href="#">https://github.com/henryjosephson/</a>.
                </p>
                <p>
                    I'm not on Instagram and only nominally have a Facebook.
                </p>
                <p>
                    If you want to email me, you can use "hi" + "+" + "fi" + "+" + this_website.
                </p>
            </Section>

            <Section id="feedback" title="V. Leave me anonymous feedback!">
                <div style={{ position: 'relative' }}>
                    <p style={{ marginTop: 0 }}>
                        I really want to be the best version of myself that I can. I aspire to change my mind as I see new evidence, and it's very important to me that I balance the knowledge that I could be totally wrong with the push to actually do the things I think are right.<sup style={{ color: '#cc0000' }}>2</sup>
                    </p>
                    {/* Footnote 2 */}
                    <div className="sidenote" style={{ top: '50%' }}>
                        <sup style={{ color: '#cc0000', marginRight: '2px' }}>2</sup>
                        I draw inspiration here from Joe Carlsmith's excellent piece <a href="#" style={{ fontStyle: 'italic' }}>On Sincerity</a>.
                    </div>
                </div>
                <p>
                    If there's any way you think I can be doing better, please <a href="#">let me know</a>.
                </p>
            </Section>

            <Footer />
        </div>
    );
};

export default Home;
