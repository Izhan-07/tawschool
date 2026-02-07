import React from 'react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    const features = [
        {
            icon: "👨‍🏫",
            title: "Qualified Faculty",
            desc: "Experienced educators dedicated to student success and mentorship."
        },
        {
            icon: "🏛️",
            title: "Modern Infrastructure",
            desc: "State-of-the-art smart classrooms, labs, and sports facilities."
        },
        {
            icon: "🛡️",
            title: "Safe Environment",
            desc: "24/7 security and a caring atmosphere for complete peace of mind."
        },
        {
            icon: "📈",
            title: "Academic Excellence",
            desc: "Consistently high results in board exams and competitive tests."
        }
    ];

    return (
        <section className="section choose-section">
            <div className="container">
                <div className="text-center mb-8">
                    <h2>Why Choose TAW School?</h2>
                    <p className="section-desc">We commit to providing the best learning environment for your child.</p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
