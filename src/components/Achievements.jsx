import React from 'react';
import './Achievements.css';

const Achievements = () => {
    return (
        <section className="section achievements-section">
            <div className="container">
                <div className="text-center mb-8">
                    <h2>Achievements & Success Stories</h2>
                    <p className="section-desc">Celebrating the milestones and victories of our students.</p>
                </div>

                <div className="stats-row">
                    <div className="stat-item">
                        <span className="stat-number">100%</span>
                        <span className="stat-label">Pass Rate</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">50+</span>
                        <span className="stat-label">Awards Won</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">1500+</span>
                        <span className="stat-label">Alumni</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">1:15</span>
                        <span className="stat-label">Teacher-Student Ratio</span>
                    </div>
                </div>

                <div className="testimonials-wrapper">
                    <h3 className="text-center mb-4">What Parents Say</h3>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <p>"The best decision we made for our child. The holistic approach really works."</p>
                            <div className="user-info">
                                <h4>Sarah Jenkins</h4>
                                <span>Parent of Grade 5 Student</span>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <p>"Excellent facilities and very supportive teachers. My son loves going to school."</p>
                            <div className="user-info">
                                <h4>Michael Doe</h4>
                                <span>Parent of Grade 8 Student</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
