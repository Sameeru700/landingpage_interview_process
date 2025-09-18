import React from 'react';
import './About.css';

const About = () => {
  const features = [
    {
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=500",
      title: "Creative Design",
      description: "Innovative and modern design solutions that capture attention and deliver exceptional user experiences."
    },
    {
      image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=500",
      title: "Performance Focused",
      description: "Optimized for speed and performance, ensuring your website loads quickly and runs smoothly."
    },
    {
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=500",
      title: "Mobile First",
      description: "Responsive design that looks and works perfectly on all devices, from mobile to desktop."
    },
    {
      image: "https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=500",
      title: "SEO Optimized",
      description: "Built with SEO best practices to help your website rank higher in search engine results."
    }
  ];

  return (
    <div className="about">
      <div className="about-hero">
        <div className="container">
          <h1 className="about-hero-title">About Our Vision</h1>
          <p className="about-hero-subtitle">
            Creating digital experiences that inspire and engage
          </p>
        </div>
      </div>

      {/* Features Section */}
      <section className="features-section section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-image">
                  <img src={feature.image} alt={feature.title} />
                </div>
                <div className="feature-content">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="section-title">Our Mission</h2>
              <p className="section-description">
                We believe in the power of thoughtful design and cutting-edge technology to transform businesses 
                and create meaningful connections with users. Our team is dedicated to delivering exceptional 
                digital solutions that not only look stunning but also drive real results.
              </p>
              <p className="section-description">
                With years of experience in web development and design, we've helped countless businesses 
                establish their digital presence and achieve their goals through innovative and user-centered approaches.
              </p>
            </div>
            <div className="mission-image">
              <img 
                src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Our mission"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section">
        <div className="container">
          <div className="values-content">
            <div className="values-image">
              <img 
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Our values"
              />
            </div>
            <div className="values-text">
              <h2 className="section-title">Our Values</h2>
              <p className="section-description">
                Excellence, innovation, and integrity guide everything we do. We're committed to staying 
                at the forefront of technology while maintaining the highest standards of quality and 
                customer service.
              </p>
              <ul className="values-list">
                <li>Innovation-driven solutions</li>
                <li>User-centered design approach</li>
                <li>Transparent communication</li>
                <li>Continuous learning and improvement</li>
                <li>Sustainable and scalable solutions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;