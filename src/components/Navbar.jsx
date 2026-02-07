import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  // Helper to handle navigation scroll or redirect
  const getLink = (hash) => {
    return isHome ? hash : `/${hash}`;
  };

  return (
    <nav className={`navbar ${scrolled || !isHome ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <div className="navbar-logo">
          <Link to="/">
            <span className="logo-icon">🎓</span>
            <span className="logo-text">TAW School</span>
          </Link>
        </div>

        <div className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`}>
          <a href={getLink("#about")} onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href={getLink("#programs")} onClick={() => setMobileMenuOpen(false)}>Programs</a>
          <Link to="/gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
          <a href={getLink("#facilities")} onClick={() => setMobileMenuOpen(false)}>Facilities</a>
          <a href={getLink("#admissions")} onClick={() => setMobileMenuOpen(false)}>Admissions</a>
          <a href={getLink("#contact")} onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <a href={getLink("#apply")} className="btn-primary mobile-only" onClick={() => setMobileMenuOpen(false)}>Apply Now</a>
        </div>

        <div className="navbar-actions">
          <a href={getLink("#apply")} className="btn-primary desktop-only">Apply Now</a>
          <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
