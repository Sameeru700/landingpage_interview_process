import React, { useEffect, useRef } from 'react';
import './Services.css';

const Services = () => {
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

  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Create stunning, user-friendly interfaces that engage and convert visitors into customers.",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: "💻",
      title: "Web Development",
      description: "Build fast, responsive, and scalable websites using the latest technologies and frameworks.",
      features: ["React/Vue.js", "Node.js", "Database Design", "API Integration"],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: "📱",
      title: "Mobile Apps",
      description: "Develop native and cross-platform mobile applications for iOS and Android devices.",
      features: ["React Native", "Flutter", "iOS/Android", "App Store Optimization"],
      color: "from-pink-500 to-red-600"
    }
  ];

  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="services-background">
        <div className="services-gradient"></div>
        <div className="services-pattern"></div>
      </div>
      
      <div className="container">
        <div className="services-header animate-on-scroll">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            We offer comprehensive digital solutions to help your business thrive in the modern digital landscape.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`service-card animate-on-scroll`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-header">
                <div className="service-icon">
                  <span>{service.icon}</span>
                </div>
                <h3 className="service-title">{service.title}</h3>
              </div>
              
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="service-feature">
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="service-footer">
                <button className="service-btn">
                  Learn More
                  <span className="btn-arrow">→</span>
                </button>
              </div>
              
              <div className={`service-gradient bg-gradient-to-br ${service.color}`}></div>
            </div>
          ))}
        </div>

     
      </div>
    </section>
  );
};

export default Services;