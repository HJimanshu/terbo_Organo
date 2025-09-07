import React from 'react';
import './Home.css';

const AboutSection = () => {
  return (
    <section className="about-section">
        <div className="about-header">
          <h2>About Us</h2>
          <p>At Tribo Organo, we take pride in our values</p>
          <button className="learn-more-btn">Learn more</button>
        </div>

        <div className="about-content">
          <div className="about-main">
            <div className="about-features">
              <div className="feature-card">
                <div className="feature-number">1</div>
                <div className="feature-content">
                  <h3>What Do We Do</h3>
                  <p>You get a 2-week free trial to kickstart your wellness journey with our organic products.</p>
                  <p>We give you a free course that guides you through the benefits of organic living.</p>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-number">2</div>
                <div className="feature-content">
                  <h3>Our Products</h3>
                  <p>Discover our range of organic products sourced directly from nature's finest ingredients.</p>
                  <p>Each product is carefully crafted to bring you the purest form of organic goodness.</p>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-number">3</div>
                <div className="feature-content">
                  <h3>How Do We Help</h3>
                  <p>Create success stories with our premium organic solutions for your daily needs.</p>
                  <p>Use our multimedia resources, videos, and coaching sessions to enhance your organic lifestyle.</p>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-number">4</div>
                <div className="feature-content">
                  <h3>Community Impact</h3>
                  <p>With access to online learning resources, anyone can embrace the organic revolution.</p>
                  <p>Join our community of health-conscious individuals transforming their lives.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-sidebar">
            <h3>Why Choose Us?</h3>
            <p>At Tribo Organo, we're committed to providing the highest quality organic products sourced directly from the Himalayas. Our dedication to purity and sustainability sets us apart.</p>
            <p>We believe in transparency, quality, and making organic living accessible to everyone. Our team of experts carefully selects each ingredient to ensure you receive nothing but the best.</p>
          </div>
        </div>
      
    </section>
  );
};

export default AboutSection;