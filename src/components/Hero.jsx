import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div 
          className="hero-gradient"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.3) 0%, rgba(139, 92, 246, 0.2) 50%, transparent 100%)`
          }}
        ></div>
      
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <span className="badge-icon">🚀</span>
              Welcome to the Future of Design
            </div>
            <h1 className="hero-title">
            
              <span className="gradient-text"> Digital Experiences</span>
              <br />That Inspire & Engage
            </h1>
          
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">98%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Awards Won</span>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="btn hero-btn-primary" onClick={scrollToContact}>
                Start Your Project
                <span className="btn-arrow">→</span>
              </button>
              <button className="btn btn-outline hero-btn-secondary" onClick={scrollToAbout}>
                Learn More
              </button>
            </div>
          </div>
          
          <div className="hero-right">
            <div className="hero-image-container">
              <div className="hero-image-wrapper">
                <img 
                  src="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Creative workspace showcasing modern design"
                  className="hero-image"
                 />
                <div className="image-overlay"></div>
              </div>
              <div className="floating-elements">
                <div className="floating-card card-1">
                  <div className="card-icon">💡</div>
                  <div className="card-text">
                    <span className="card-title">Innovation</span>
                    <span className="card-subtitle">Cutting-edge solutions</span>
                  </div>
                </div>
                <div className="floating-card card-2">
                  <div className="card-icon">⚡</div>
                  <div className="card-text">
                    <span className="card-title">Performance</span>
                    <span className="card-subtitle">Lightning fast</span>
                  </div>
                </div>
                <div className="floating-card card-3">
                  <div className="card-icon">🎨</div>
                  <div className="card-text">
                    <span className="card-title">Design</span>
                    <span className="card-subtitle">Pixel perfect</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      
      </div>
    </section>
  );
};

export default Hero;