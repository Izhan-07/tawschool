import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image">
                        <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students learning" />
                        <div className="experience-badge">
                            <span className="years">25+</span>
                            <span className="text">Years of Excellence</span>
                        </div>
                    </div>
                    <div className="about-content">
                        <h4 className="section-subtitle">About Our School</h4>
                        <h2>Nurturing Potential, Inspiring Excellence</h2>
                        <p>
                            Welcome to <strong>TAW School</strong>, where we believe in the transformative power of education.
                            Since our inception, we have been dedicated to providing a distinct environment of excellence
                            where children are challenged to reach their highest potential.
                        </p>
                        <p>
                            Our holistic approach integrates academic rigor with creative exploration and community service,
                            fostering well-rounded individuals ready to lead in a global society.
                        </p>

                        <div className="values-grid">
                            <div className="value-item">
                                <h3>Vision</h3>
                                <p>To be a beacon of educational excellence, empowering students to become responsible global citizens.</p>
                            </div>
                            <div className="value-item">
                                <h3>Mission</h3>
                                <p>To provide a safe, inclusive, and stimulating learning environment that encourages critical thinking and character development.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
