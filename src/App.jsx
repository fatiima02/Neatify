import React, { useState } from 'react';
import './App.css';
import img1 from './Images/Image-Photoroom (9) 1.png';
import img from './Images/Cleaner.png';
import img2 from './Images/Phone.png';
import img3 from './Images/Laptop.png';
import About from './About';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedCleaner, setSelectedCleaner] = useState(null);
  
  const [signupForm, setSignupForm] = useState({
    userName: '',
    email: '',
    password: ''
  });

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    service: '',
    address: ''
  });

  const cleaners = [
    {
      id: 1,
      name: 'Albayt cleaning',
      rating: 4.9,
      reviews: 127,
      services: ['Deep Cleaning', 'Regular Cleaning', 'Laundry', 'Fumigation'],
      verified: true,
      experience: '5 years',
      description: 'Professional cleaner with expertise in deep cleaning and eco-friendly products.'
    },
    {
      id: 2,
      name: 'Ray cleaners',
      rating: 4.8,
      reviews: 95,
      services: ['Deep Cleaning', 'Office Cleaning', 'Carpet Cleaning'],
      verified: true,
      experience: '7 years',
      description: 'Specialized in commercial and residential deep cleaning services.'
    },
    {
      id: 3,
      name: 'JK sprinkle & shine',
      rating: 5.0,
      reviews: 203,
      services: ['Deep Cleaning', 'Window Cleaning', 'Post-Construction'],
      verified: true,
      experience: '8 years',
      description: 'Expert in post-construction cleaning and detailed window cleaning.'
    },
    {
      id: 4,
      name: 'Homepro',
      rating: 4.7,
      reviews: 84,
      services: ['Regular Cleaning', 'Deep Cleaning', 'Kitchen Deep Clean'],
      verified: true,
      experience: '4 years',
      description: 'Thorough and reliable cleaner with attention to detail.'
    },
    {
      id: 5,
      name: 'AB clean',
      rating: 4.5,
      reviews: 77,
      services: ['Lanaundry'],
      verified: true,
      experience: '6 years',
      description: 'A laundry cleaner with 6 years of experience.'
    }
  ];

  const handleSignupInputChange = (e) => {
    setSignupForm({
      ...signupForm,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginInputChange = (e) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSignupSubmit = () => {
    if (!signupForm.userName || !signupForm.email || !signupForm.password) {
      return;
    }

    if (signupForm.password.length < 6) {
      return;
    }

    const newUser = {
      name: signupForm.userName,
      email: signupForm.email
    };

    setCurrentUser(newUser);
    setIsLoggedIn(true);
    setActiveTab('cleaners');
    
    setSignupForm({
      userName: '',
      email: '',
      password: ''
    });
  };

  const handleLoginSubmit = () => {
    if (!loginForm.email || !loginForm.password) {
      return;
    }

    const user = {
      name: loginForm.email.split('@')[0],
      email: loginForm.email
    };

    setCurrentUser(user);
    setIsLoggedIn(true);
    setActiveTab('cleaners');
    
    setLoginForm({
      email: '',
      password: ''
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab('home');
  };

  const handleBooking = (cleaner) => {
    setSelectedCleaner(cleaner);
    setActiveTab('booking');
  };

  const handleFormSubmit = () => {
    if (bookingForm.name && bookingForm.email && bookingForm.phone && 
        bookingForm.date && bookingForm.service && bookingForm.address) {
      setBookingForm({
        name: '',
        email: '',
        phone: '',
        date: '',
        service: '',
        address: ''
      });
      setActiveTab('cleaners');
    }
  };

  const handleInputChange = (e) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterSubmit = () => {
    alert('application submitted! we will contact you within 48 hours')
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo" onClick={() => !isLoggedIn && setActiveTab('home')} style={{ cursor: !isLoggedIn ? 'pointer' : 'default' }}>
            
            <span className="logo-text">Neatify</span>
            
          </div>
          
          <nav className="nav">
            {!isLoggedIn ? (
              <>
            <ul className='header-list'>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('home'); }}>Home</a></li>
                  <li><a href="#" onClick={(e) => {  setActiveTab('about'); }}>About</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('services'); }}>Services</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('contact'); }}>Contact Us</a></li>
                </ul>

                <button 
                  className={activeTab === 'signup' ? 'nav-link active' : 'nav-link'}
                  onClick={() => setActiveTab('signup')}
                >
                  Sign up
                </button>
                <button 
                  className={activeTab === 'login' ? 'nav-link active login-btn' : 'nav-link login-btn'}
                  onClick={() => setActiveTab('login')}
                >
                  Login
                </button>

              </>
            ) : (
              <>
              <button
               className={activeTab === 'home' ? 'nav-link active' : 'nav-link'}
               onClick={() => setActiveTab('home')}
              >
                Home
              </button>
                <button 
                  className={activeTab === 'cleaners' ? 'nav-link active' : 'nav-link'}
                  onClick={() => setActiveTab('cleaners')}
                >
                  Find Cleaners
                </button>
                <button 
                  className={activeTab === 'premium' ? 'nav-link active' : 'nav-link'}
                  onClick={() => setActiveTab('premium')}
                >
                  Premium plans
                </button>
                {/*<button 
                  className={activeTab === 'register' ? 'nav-link active' : 'nav-link'}
                  onClick={() => setActiveTab('register')}
                >
                  register as cleaner
                </button>*/}
                <button className="nav-link logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
        
      </header>

      <main className="main">
        {activeTab === 'home' && (
          <div className="home">
            <section className="landing-page" >
              <div className="landing-overlay" >
                <div className="landing-content">
                  <h1 className="landing-title">Welcome to</h1><h1 style={{color: '#1e40af'}}> Neatify</h1>
                  <p className="landing-subtitle">Connecting you with trusted <br/> and professional cleaners.</p>
                  <div className='image-content'>
                  </div>
                  <div className="landing-buttons">
                    <button className="landing-btn signup-btn" onClick={() => setActiveTab('register')} >
                    Get started
                    </button>
                  </div>
                  
                </div>
              </div>
              <div className='image-container'>
                <div className='image-page'>
                  <img src={img1} alt="Neatify cleaning service" />
                </div>
              </div>
            </section>

            <section className="features">
              <div className="container">
                <h2 className="section-title">Why Choose Neatify?</h2>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon"><img src={img} alt="Verified professional cleaner" /></div>
                    <h3>Verified Professionals</h3>
                    <p>All cleaners are background checked and verified for your safety</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon"><img src={img2} alt="Customer reviews on phone" /></div>
                    <h3>Trusted Reviews</h3>
                    <p>Real ratings and reviews from actual customers</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon"><img src={img3} alt="Easy online booking" /></div>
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
                    <div className="step-number" >2</div>
                    <h3>Book Your Service</h3>
                    <p>Select your preferred date and time, choose the service type, and confirm your booking.</p>
                  </div>
                  <div className="step-card">
                    <div className="step-number">3</div>
                    <h3>Enjoy Clean Spaces</h3>
                    <p>Sit back and relax while our professional cleaners take care of your space.</p>
                  </div>
                </div>
              </div>
            </section>
            <section className="benefits">
              <h1 className='benefit-header'></h1>
              <div className="container">
                <div className="benefits-grid">
                  <div className="benefit-section">
                    <h2>For Customers</h2>
                    <ul className="benefit-list">
                      <li>Easy access to reliable cleaning services</li>
                      <li>Choose cleaners based on reviews and ratings</li>
                      <li>Save time and ensure quality</li>
                      <li>Secure payment and booking system</li>
                    </ul>
                  </div>
                  <div className="benefit-section">
                    <h2>For Cleaners</h2>
                    <ul className="benefit-list">
                      <li>More visibility and steady job opportunities</li>
                      <li>Build reputation through customer feedback</li>
                      <li>Simplified communication and scheduling</li>
                      <li>Grow your business without expensive ads</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="about-page">
            <div className="container">
              <h2 className="page-title">About Neatify</h2>
              <div className="about-content">
                <section className="about-section">
                  <h3>Our Story</h3>
                  <p>Neatify connect people who need cleaning services with reliable, professional cleaners. We understand that finding trustworthy cleaning services can be challenging, and we're here to make that process seamless and stress-free.</p>
                </section>

                <section className="about-section">
                  <h3>Our Mission</h3>
                  <p>We strive to create a website where quality cleaning services are accessible to everyone, while providing cleaners with opportunities to grow their businesses and showcase their expertise. Our commitment is to maintain the highest standards of service, trust, and customer satisfaction.</p>
                </section>

                <section className="about-section">
                  <h3>Our Values</h3>
                  <div className="values-grid">
                    <div className="value-card">
                      <h4>Trust</h4>
                      <p>Building trust between customers and cleaners through transparency and accountability.</p>
                    </div>
                    <div className="value-card">
                      <h4>Quality</h4>
                      <p>Ensuring every service meets our high standards of excellence.</p>
                    </div>
                    <div className="value-card">
                      <h4>Community</h4>
                      <p>Creating a supportive community that benefits both customers and service providers.</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="services-page">
            <div className="container">
              <h2 className="page-title">Our Services</h2>
              <p className="services-intro"> Our cleaners offer comprehensive solutions to meet all your cleaning needs.</p>
              
              <div className="services-grid">
                <div className="service-card">
                  <h3>Deep Cleaning</h3>
                  <p>Comprehensive cleaning service that covers every corner of your space.</p>
                  <ul className="service-includes">
                    <li>Thorough dusting and vacuuming</li>
                    <li>Kitchen and bathroom deep clean</li>
                    <li>Window and mirror cleaning</li>
                    <li>Floor scrubbing and polishing</li>
                  </ul>
                </div>

                <div className="service-card">
                  <h3>Regular Cleaning</h3>
                  <p>Maintain a consistently clean home with our regular cleaning services.</p>
                  <ul className="service-includes">
                    <li>General tidying and organization</li>
                    <li>Surface wiping and dusting</li>
                    <li>Bathroom sanitization</li>
                    <li>Kitchen cleaning</li>
                  </ul>
                </div>

                <div className="service-card">
                  <h3>Office Cleaning</h3>
                  <p>Professional cleaning services for offices and commercial spaces to create a clean, productive work environment.</p>
                  <ul className="service-includes">
                    <li>Desk and workstation cleaning</li>
                    <li>Common area maintenance</li>
                    <li>Restroom sanitization</li>
                    <li>Trash removal and recycling</li>
                  </ul>
                </div>

                <div className="service-card">
                  <h3>Window Cleaning</h3>
                  <p>Crystal clear windows inside and out. Professional window cleaning for homes and businesses.</p>
                  <ul className="service-includes">
                    <li>Interior and exterior windows</li>
                    <li>Screen cleaning</li>
                    <li>Sill and frame cleaning</li>
                    <li>Streak-free finish</li>
                  </ul>
                </div>

                <div className="service-card">
                  <h3>Laundry Services</h3>
                  <p>Complete laundry solutions including washing, drying, folding, and ironing services.</p>
                  <ul className="service-includes">
                    <li>Wash and fold service</li>
                    <li>Ironing and pressing</li>
                    <li>Delicate garment care</li>
                    <li>Pick-up and delivery options</li>
                  </ul>
                </div>

                <div className="service-card">
                  <h3>Post-Construction Cleaning</h3>
                  <p>Specialized cleaning after construction or renovation projects to remove dust, debris, and make your space move-in ready.</p>
                  <ul className="service-includes">
                    <li>Dust and debris removal</li>
                    <li>Surface cleaning and polishing</li>
                    <li>Paint and adhesive removal</li>
                    <li>Final inspection cleaning</li>
                  </ul>
                </div>

                <div className="service-card">
                  <h3>Fumigation</h3>
                  <p>Professional pest control and fumigation services to keep your home or office pest-free.</p>
                  <ul className="service-includes">
                    <li>Comprehensive pest inspection</li>
                    <li>Safe fumigation treatments</li>
                    <li>Follow-up services</li>
                    <li>Prevention recommendations</li>
                  </ul>
                </div>

                <div className="service-card">
                  <h3>Kitchen Deep Clean</h3>
                  <p>Intensive kitchen cleaning including appliances, cabinets, and hard-to-reach areas.</p>
                  <ul className="service-includes">
                    <li>Appliance deep cleaning</li>
                    <li>Cabinet interior/exterior cleaning</li>
                    <li>Countertop and sink sanitization</li>
                    <li>Floor degreasing</li>
                  </ul>
                </div>
              </div>

              <div className="service-cta">
                <h3>Ready to book a service?</h3>
                <p>View our verified cleaners and find the perfect match for your needs.</p>
                <button className="cta-button" onClick={() => setActiveTab(isLoggedIn ? 'cleaners' : 'signup')}>
                  {isLoggedIn ? 'Find Cleaners' : 'Get Started'}
                </button>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'contact' && (
  <div className='contact'>
    <div className='container'>
      <div className='contact-content'>
        <div className='contact-header'>
          <h2>Contact Us</h2>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div className='contact-container'>
          <div className='contact-info'>
            <h3>Reach us on</h3>
            
            <div className='contact-item'>
              
              <div className='contact-details'>
                <h4>Email</h4>
                <p><a href="mailto:neatify@gmail.com">neatify@gmail.com</a></p>
              </div>
            </div>

            <div className='contact-item'>
              
              <div className='contact-details'>
                <h4>Phone</h4>
                <p><a href="tel:+2348000000000">(+234) 08000000000</a></p>
              </div>
            </div>
          </div>
          <div className='contact-form-section'>
            <h3>Send Us a Message</h3>
            <div className='form-group'>
              <label htmlFor="contact-name">Name</label>
              <input type="text" id="contact-name" placeholder="Your name" />
            </div>
            <div className='form-group'>
              <label htmlFor="contact-email">Email</label>
              <input type="email" id="contact-email" placeholder="your.email@example.com" />
            </div>
            <div className='form-group'>
              <label htmlFor="contact-subject">Subject</label>
              <input type="text" id="contact-subject" placeholder="How can we help?" />
            </div>
            <div className='form-group'>
              <label htmlFor="contact-message">Message</label>
              <textarea 
                id="contact-message" 
                rows="5" 
                placeholder="Tell us more about your inquiry..."
              ></textarea>
            </div>
            <button className="submit-button" onClick={() => alert('Message sent! We will get back to you soon.')}>
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

        {activeTab === 'signup' && (
          <div className='signup'>
            <div className='container'>
              <div className='signup-container'>
                <h2 className='signup-title'>Welcome to Neatify</h2>
                <h4 className='signup-subtitle'>Sign Up</h4>
                <p className='signup-description'>Enter your details to sign up</p>
                <div className='signup-form'>
                  <div className='form-group'>
                    <label htmlFor="user-name">User Name</label>
                    <input 
                      type="text" 
                      id='user-name' 
                      name='userName'
                      value={signupForm.userName}
                      onChange={handleSignupInputChange}
                      placeholder='Enter your username'
                    />
                 </div>
                 
                  <div className='form-group'>
                    <label htmlFor="signup-email">Email</label>
                    <input 
                      type="email" 
                      id='signup-email'
                      name='email'
                      value={signupForm.email}
                      onChange={handleSignupInputChange}
                      placeholder='Enter your email'
                    />
                  </div>
                  <div className='form-group'>
                    <label htmlFor="signup-password">Password</label>
                    <input 
                      type="password" 
                      id='signup-password'
                      name='password'
                      value={signupForm.password}
                      onChange={handleSignupInputChange}
                      placeholder='Create a password (min 6 characters)'
                    />
                  </div>
                  <button onClick={handleSignupSubmit} className="submit-button">
                    Sign Up
                  </button>
                  <p className='signup-footer-text'>
                    Already have an account? 
                    <button className="text-link" onClick={() => setActiveTab('login')}>
                      Login here
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        
        
        {activeTab === 'login' && (
          <div className='login'>
            <div className='container'>
              <div className='login-container'>
                <h2 className='login-title'>Welcome Back</h2>
                <h4 className='login-subtitle'>Login</h4>
                <p className='login-description'>Enter your details to login</p>
                <div className='login-form'>
                  <div className='form-group'>
                    <label htmlFor="login-email">Email</label>
                    <input 
                      type="email" 
                      id='login-email'
                      name='email'
                      value={loginForm.email}
                      onChange={handleLoginInputChange}
                      placeholder='Enter your email'
                    />
                  </div>
                  <div className='form-group'>
                    <label htmlFor="login-password">Password</label>
                    <input 
                      type="password" 
                      id='login-password'
                      name='password'
                      value={loginForm.password}
                      onChange={handleLoginInputChange}
                      placeholder='Enter your password'
                    />
                  </div>
                  <button onClick={handleLoginSubmit} className="submit-button">
                    Login
                  </button>
                  <p className='login-footer-text'>
                    Don't have an account? 
                    <button className="text-link" onClick={() => setActiveTab('signup')}>
                      Sign up here
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'premium' &&(
          <div className='premium'>
            <div className='premium-content'>
            <div className='container-header'>
              <div className='head'>
              <h2 className='Premium-title'>Grow your Cleaning Business </h2>
              </div>
              <p className='premium-description'></p>
            </div>
            <div className=''>
            <div className='my-premium'>
           <div className='premium-container'>
            <div className='basic-container'>
            <h2 className='premium-header'>Basic</h2>
            <p className='premium-paragraph'>Get started</p>
            <h1 className='header-one'>Free</h1>
            <ul className='premium-list'>
              <li>A simple profile with service and details </li>
              <li>Appear in the cleaners directory</li>
              <li>Customer review and ratings</li>
              <li>Receive unlimited booking bookings</li>
              <li>Your business listed for customers</li>
              <li>Free public listing</li>
            </ul>
            <button className='premium-button'>Current page</button>
            </div>
            <div className='premium-border'>
            <div className='basic-container'>
              <div className='highlight'>
            <div className='premium-badge'>MOST POPULAR</div>
            <h2 className='premium-header'>Premium⭐</h2>
            <p className='premium-paragraph'>Boost your visibility</p>
            <h1 className='header-one'>N1500 per month</h1>
            <ul className='premium-list'>
              <li>Everything in basic</li>
              <li>Top Cleaners section placement</li>
              <li>Priority in search result</li>
              <li>premium badge on profile</li>
              <li>Enhanced profile with gallery</li>
              <li>Priority customer support</li>
            </ul>
            <button className='premium-button'>Upgrade to premium</button>
            </div>
            </div>
            </div>
            <div className='basic-container'>
              <h2 className='premium-header'>Elite💎</h2>
              <p className='premium-paragraph'>Get started on neatify</p>
              <h1 className='header-one'>N2500 per month</h1>
              <ul className='premium-list'>
                <li>Unlock the hightest level of visibility</li>
                <li>Everything in premium</li>
                <li>Advanced scheduling tools</li>
                <li>Analytics dashboard</li>
                <li>Direct messaging with customers</li>
                <li>Social media promotion</li>
              </ul>
              <button className='premium-button'>Upgrade to pro</button>
              </div>
              </div>
              </div>
            </div>
            </div>
          </div>
          
        )}

        {activeTab === 'cleaners' && (
          <div className="cleaners">
            <div className="container">
              <h2 className="page-title">Available Cleaners</h2>
              <div className="cleaners-grid">
                {cleaners.map(cleaner => (
                  <div key={cleaner.id} className="cleaner-card">
                    <div className="cleaner-header">
                      
                      <div className="cleaner-info">
                        <h3 className="cleaner-name">
                          {cleaner.name}
                          {cleaner.verified && <span className="verified-badge">✓</span>}
                        </h3>
                        <div className="cleaner-rating">
                          <span className="rating-stars">⭐ {cleaner.rating}</span>
                          <span className="rating-count">({cleaner.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>
                    <p className="cleaner-description">{cleaner.description}</p>
                    <div className="cleaner-details">
                      <div className="detail-item">
                        <strong>Experience:</strong> {cleaner.experience}
                      </div>
                    </div>
                    <div className="cleaner-services">
                      <strong>Services:</strong>
                      <div className="services-tags">
                        {cleaner.services.map((service, index) => (
                          <span key={index} className="service-tag">{service}</span>
                        ))}
                      </div>
                    </div>
                    <button 
                      className="book-button"
                      onClick={() => handleBooking(cleaner)}
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'booking' && selectedCleaner && (
          <div className="booking">
            <div className="container">
              <div className="booking-container">
                <h2 className="page-title">Book {selectedCleaner.name}</h2>
                <div className="booking-content">
                  <div className="selected-cleaner-info">
                    <h3>{selectedCleaner.name}</h3>
                    <div className="cleaner-rating">
                      
                    </div>
                  </div>
                  <div className="booking-form">
                    <div className="form-group">
                      <label htmlFor="name">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={bookingForm.name}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="booking-email">Email</label>
                      <input
                        type="email"
                        id="booking-email"
                        name="email"
                        value={bookingForm.email}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={bookingForm.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="date">Preferred Date & Time</label>
                      <input
                        type="datetime-local"
                        id="date"
                        name="date"
                        value={bookingForm.date}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="service">Service Type</label>
                      <select
                        id="service"
                        name="service"
                        value={bookingForm.service}
                        onChange={handleInputChange}
                      >
                        <option value="">Select a service</option>
                        {selectedCleaner.services.map((service, index) => (
                          <option key={index} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="address">Service Address</label>
                      <textarea
                        id="address"
                        name="address"
                        value={bookingForm.address}
                        onChange={handleInputChange}
                        rows="3"
                      ></textarea>
                    </div>
                    <button onClick={handleFormSubmit} className="submit-button">
                      Confirm Booking
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'register' && (
          <div className="register">
            <div className="container">
              <h2 className="page-title">Become a Neatify Cleaner</h2>
              <div className="register-content">
                <div className="register-benefits">
                  <h3>Why Join Neatify?</h3>
                  <ul className="benefit-list">
                    <li>Get more clients without expensive advertising</li>
                    <li>Build your reputation through verified reviews</li>
                    <li>Manage your schedule easily</li>
                    <li>Receive steady job opportunities</li>
                    <li>Connect with customers looking for quality service</li>
                  </ul>
                </div>
                <div className="register-form">
                  <div className="form-group">
                    <label htmlFor="cleaner-name">Company Name</label>
                    <input type="text" id="cleaner-name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cleaner-email">Email</label>
                    <input type="email" id="cleaner-email" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cleaner-phone">Phone Number</label>
                    <input type="tel" id="cleaner-phone" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="experience">Years of Experience</label>
                    <input type="number" id="experience" min="0" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="services">Services Offered</label>
                    <textarea 
                      id="services" 
                      rows="3" 
                      placeholder="e.g., Deep Cleaning, Regular Cleaning, Window Cleaning"
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label htmlFor="bio">About You</label>
                    <textarea 
                      id="bio" 
                      rows="4" 
                      placeholder="Tell us about your experience and expertise"
                    ></textarea>
                  </div>
                  <button onClick={handleRegisterSubmit} className="submit-button">
                    Submit Application
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      
      {activeTab === 'home' && (
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h4>Neatify</h4>
                <p>Connecting users with verified cleaners.</p>
              </div>
              <div className="footer-section">
                <h4>Quick Links</h4>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#cleaners">Find Cleaners</a></li>
                  <li><a href="#how">How It Works</a></li>
                </ul>
              </div>
              <div className="footer-section">
                <h4>Contact</h4>
                <p>Email: neatify@gmail.com</p>
                <p>Phone: (+234) 08000000000</p>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2025 Neatify. All rights reserved.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
export default App;