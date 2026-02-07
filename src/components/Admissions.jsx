import React from 'react';
import './Admissions.css';

const Admissions = () => {
    return (
        <section id="admissions" className="section admissions-section">
            <div className="container">
                <div className="text-center mb-8">
                    <h2>Admission Process</h2>
                    <p className="section-desc">Join our family in a few simple steps.</p>
                </div>

                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-number">1</div>
                        <div className="timeline-content">
                            <h3>Inquiry & Registration</h3>
                            <p>Fill out the online inquiry form or visit the school office to register your interest.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-number">2</div>
                        <div className="timeline-content">
                            <h3>Application Form</h3>
                            <p>Purchase and submit the application form along with necessary documents.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-number">3</div>
                        <div className="timeline-content">
                            <h3>Evaluation / Interaction</h3>
                            <p>Student interaction or entrance test (depending on the grade) followed by parent interaction.</p>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-number">4</div>
                        <div className="timeline-content">
                            <h3>Fee Payment</h3>
                            <p>Upon selection, pay the admission fee to confirm the seat.</p>
                        </div>
                    </div>
                </div>

                <div className="admissions-note">
                    <p><strong>Eligibility:</strong> Minimum age for Kindergarten is 3+ years as of June 1st.</p>
                    <p><strong>Documents Required:</strong> Birth Certificate, Transfer Certificate (if applicable), Passport photos, Aadhar Card.</p>
                </div>
            </div>
        </section>
    );
};

export default Admissions;
