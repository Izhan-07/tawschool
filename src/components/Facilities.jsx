import React from 'react';
import './Facilities.css';

const Facilities = () => {
    const facilities = [
        { name: "Smart Classrooms", img: "https://images.unsplash.com/photo-1577896332173-66db8aec5a6c?auto=format&fit=crop&w=600&q=60" },
        { name: "Science Labs", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=60" },
        { name: "Library", img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=60" },
        { name: "Sports Complex", img: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=600&q=60" },
        { name: "Computer Lab", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=60" },
        { name: "Auditorium", img: "https://images.unsplash.com/photo-1515168816537-c971d879ba1e?auto=format&fit=crop&w=600&q=60" }
    ];

    return (
        <section id="facilities" className="section facility-section">
            <div className="container">
                <div className="text-center mb-8">
                    <h2>Campus Facilities</h2>
                    <p className="section-desc">World-class amenities to support comprehensive development.</p>
                </div>

                <div className="facility-grid">
                    {facilities.map((fac, idx) => (
                        <div className="facility-item" key={idx}>
                            <div className="facility-img-wrapper">
                                <img src={fac.img} alt={fac.name} loading="lazy" />
                                <div className="facility-overlay">
                                    <h3>{fac.name}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Facilities;
