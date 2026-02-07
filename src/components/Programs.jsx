import React from 'react';
import './Programs.css';

const Programs = () => {
    return (
        <section id="programs" className="section programs-section">
            <div className="container">
                <div className="text-center mb-8">
                    <h2>Academic Programs</h2>
                    <p className="section-desc">Comprehensive curriculum designed for State Board excellence.</p>
                </div>

                <div className="programs-grid">
                    <div className="program-card">
                        <div className="program-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}></div>
                        <div className="program-content">
                            <h3>Primary School</h3>
                            <p className="grades">Grades 1 - 5</p>
                            <p>Focus on foundational literacy, numeracy, and creative expression through activity-based learning.</p>
                        </div>
                    </div>

                    <div className="program-card">
                        <div className="program-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}></div>
                        <div className="program-content">
                            <h3>Middle School</h3>
                            <p className="grades">Grades 6 - 8</p>
                            <p>Bridging the gap with subject-specific learning, critical thinking, and collaborative projects.</p>
                        </div>
                    </div>

                    <div className="program-card">
                        <div className="program-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1427504746696-ea5abc7dba3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}></div>
                        <div className="program-content">
                            <h3>High School</h3>
                            <p className="grades">Grades 9 - 10</p>
                            <p>Rigorous preparation for board exams with a focus on deep understanding and academic discipline.</p>
                        </div>
                    </div>

                    <div className="program-card">
                        <div className="program-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}></div>
                        <div className="program-content">
                            <h3>Higher Secondary</h3>
                            <p className="grades">Grades 11 - 12</p>
                            <p>Specialized streams (Science, Commerce) to prepare students for university and professional careers.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Programs;
