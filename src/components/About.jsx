import React, { useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: "🎨",
      title: "Creative Design",
      description: "Innovative and modern design solutions that capture attention and deliver exceptional user experiences with pixel-perfect precision.",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      icon: "⚡",
      title: "Performance Focused",
      description: "Optimized for speed and performance, ensuring your website loads quickly and runs smoothly across all devices and platforms.",
      image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      icon: "📱",
      title: "Mobile First",
      description: "Responsive design that looks and works perfectly on all devices, from mobile phones to desktop computers with seamless transitions.",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=500"
    }
  ];

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="about-background">
        <div className="about-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
      
      <div className="container">
        <div className="about-header animate-on-scroll">
          <h2 className="section-title">About Our Vision</h2>
          <p className="section-subtitle">
            We're passionate about creating digital experiences that inspire, engage, and drive meaningful results for businesses worldwide.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className={`feature-card animate-on-scroll`} style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="feature-image">
                <img src={feature.image} alt={feature.title} />
                <div className="feature-overlay">
                  <div className="feature-icon">{feature.icon}</div>
                </div>
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mission Section */}
        <div className="mission-section animate-on-scroll">
          <div className="mission-content">
            <div className="mission-text">
              <div className="mission-badge">
                <span className="badge-icon">🎯</span>
                Our Mission
              </div>
              <h3 className="mission-title">Transforming Ideas Into Digital Reality</h3>
              <p className="mission-description">
                We believe in the power of thoughtful design and cutting-edge technology to transform businesses 
                and create meaningful connections with users. Our team is dedicated to delivering exceptional 
                digital solutions that not only look stunning but also drive real results.
              </p>
              <p className="mission-description">
                With years of experience in web development and design, we've helped countless businesses 
                establish their digital presence and achieve their goals through innovative and user-centered approaches.
              </p>
              <div className="mission-stats">
                <div className="mission-stat">
                  <span className="stat-number">5+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="mission-stat">
                  <span className="stat-number">200+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
                <div className="mission-stat">
                  <span className="stat-number">99%</span>
                  <span className="stat-label">Success Rate</span>
                </div>
              </div>
            </div>
            <div className="mission-image">
              <div className="image-wrapper">
                <img 
                  src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Our mission - team collaboration"
                />
                <div className="image-decoration"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="values-section animate-on-scroll">
          <div className="values-content">
            <div className="values-image">
              <div className="image-wrapper">
                <img 
                  src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Our values - innovation and creativity"
                />
                <div className="image-decoration"></div>
              </div>
            </div>
            <div className="values-text">
              <div className="values-badge">
                <span className="badge-icon">💎</span>
                Our Values
              </div>
              <h3 className="values-title">Excellence, Innovation & Integrity</h3>
              <p className="values-description">
                Excellence, innovation, and integrity guide everything we do. We're committed to staying 
                at the forefront of technology while maintaining the highest standards of quality and 
                customer service.
              </p>
              <ul className="values-list">
                <li>
                  <span className="list-icon">✨</span>
                  <div>
                    <strong>Innovation-driven solutions</strong>
                    <p>Cutting-edge technology and creative approaches</p>
                  </div>
                </li>
             
              
              
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;