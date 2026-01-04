import React from 'react';
import './LandingPage.css';

const LandingPage = () =>{(
    <>
        
          <div className="home">
            <div className="landing-page">
              <div className="landing-overlay">
                <div className="landing-content">
                  <h1 className="landing-title">Welcome to Neatify</h1>
                  <p className="landing-subtitle">Connecting you with trusted and professional cleaners.</p>
                  <div className="landing-buttons">
                    <button className="landing-btn signup-btn">
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <section className="features">
              <div className="container">
                <h2 className="section-title">Why Choose Neatify?</h2>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">✓</div>
                    <h3>Verified Professionals</h3>
                    <p>All cleaners are background checked and verified for your safety</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">⭐</div>
                    <h3>Trusted Reviews</h3>
                    <p>Real ratings and reviews from actual customers</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">📅</div>
                    <h3>Easy Booking</h3>
                    <p>Simple scheduling system to book your preferred time</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="how-it-works">
              <div className="container">
                <h2 className="section-title">How Neatify Works</h2>
                <div className="steps-grid">
                  <div className="step-card">
                    <div className="step-number">1</div>
                    <h3>Browse Cleaners</h3>
                    <p>Search through our list of verified professional cleaners. Read reviews and compare services.</p>
                  </div>
                  <div className="step-card">
                    <div className="step-number">2</div>
                    <h3>Check Reviews & Ratings</h3>
                    <p>View ratings and authentic reviews from real customers to make an informed decision.</p>
                  </div>
                  <div className="step-card">
                    <div className="step-number">3</div>
                    <h3>Book Your Service</h3>
                    <p>Select your preferred date and time, choose the service type, and confirm your booking.</p>
                  </div>
                  <div className="step-card">
                    <div className="step-number">4</div>
                    <h3>Enjoy Clean Spaces</h3>
                    <p>Sit back and relax while our professional cleaners take care of your space.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          
          
          </>
);
};

export default LandingPage;