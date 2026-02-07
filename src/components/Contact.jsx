import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <h2>Contact Us</h2>
                        <p>We are here to answer your questions and help you with the admission process.</p>

                        <div className="info-item">
                            <span className="icon">📍</span>
                            <div>
                                <h4>Address</h4>
                                <p>123 Education Lane, Knowledge City, State - 560001</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <span className="icon">📞</span>
                            <div>
                                <h4>Phone</h4>
                                <p>+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <span className="icon">✉️</span>
                            <div>
                                <h4>Email</h4>
                                <p>admissions@tawschool.edu</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-wrapper" id="apply">
                        <h3>Admission Inquiry</h3>
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <input type="text" placeholder="Parent's Name" required />
                            </div>
                            <div className="form-group">
                                <input type="text" placeholder="Student's Name" required />
                            </div>
                            <div className="form-group">
                                <select required>
                                    <option value="">Select Grade</option>
                                    <option value="kg">Kindergarten</option>
                                    <option value="1-5">Primary (1-5)</option>
                                    <option value="6-8">Middle (6-8)</option>
                                    <option value="9-10">High School (9-10)</option>
                                    <option value="11-12">Higher Secondary (11-12)</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <input type="tel" placeholder="Phone Number" required />
                            </div>
                            <div className="form-group">
                                <input type="email" placeholder="Email Address" required />
                            </div>
                            <div className="form-group">
                                <textarea placeholder="Your Message" rows="4"></textarea>
                            </div>
                            <button type="submit" className="btn-primary w-100">Submit Inquiry</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
