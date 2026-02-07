import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1>Empowering Minds, Shaping Futures</h1>
                <p className="hero-subtitle">Holistic education that builds character, excellence, and leadership.</p>
                <div className="hero-buttons">
                    <a href="#apply" className="btn-primary">Apply for Admission</a>
                    <a href="#visit" className="btn-secondary btn-outline-white">Book a Campus Tour</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
