import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-background"></div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-left">
              <h1 className="hero-title">
                Create Amazing
                <span className="gradient-text"> Digital Experiences</span>
              </h1>
              <p className="hero-description">
                Transform your ideas into stunning digital solutions with our modern approach to web development. 
                We craft exceptional user experiences that engage and inspire.
              </p>
              <Link to="/contact" className="hero-button btn">
                Get Started Today
              </Link>
            </div>
            <div className="hero-right">
              <div className="hero-image">
                <img 
                  src="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Creative workspace"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;