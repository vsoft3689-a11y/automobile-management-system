import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';
import './Home.css';

const Home = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [contactError, setContactError] = useState('');
  const [contactSuccess, setContactSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
    setContactError('');
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactError('');
    setContactSuccess('');
    setLoading(true);

    try {
      const response = await api.post('/contact/public/submit', contactForm);
      if (response.data) {
        setContactSuccess('Thank you for contacting us! We will get back to you soon.');
        setContactForm({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      console.error('Contact form error:', err);
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          err.message || 
                          'Failed to send message. Please try again.';
      setContactError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      
      {/* Hero Section */}
      <div className="home-hero">
        <div className="hero-content">
          <h1>Welcome to Automobile System</h1>
          <p>Discover amazing vehicles and book your test drive today!</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <h2>About Us</h2>
          <div className="about-content">
            <p>
              Welcome to Automobile System, your trusted partner in finding the perfect vehicle. 
              We offer a wide range of premium vehicles with the best prices and excellent customer service.
            </p>
            <p>
              Our mission is to provide you with an exceptional car buying experience. We believe in 
              transparency, quality, and customer satisfaction. With years of experience in the 
              automotive industry, we are committed to helping you find your dream car.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🚗</div>
              <h3>Vehicle Sales</h3>
              <p>Browse our extensive collection of premium vehicles with competitive pricing.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📅</div>
              <h3>Test Drive Booking</h3>
              <p>Book a test drive for any vehicle and experience it before you buy.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💳</div>
              <h3>Easy Payment</h3>
              <p>Secure and convenient payment options for your vehicle purchase.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛠️</div>
              <h3>Customer Support</h3>
              <p>24/7 customer support to assist you with all your automotive needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <h2>Contact Us</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
              <div className="contact-details">
                <p><strong>Email:</strong> info@automobile.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Address:</strong> 123 Auto Street, City, State 12345</p>
              </div>
            </div>
            <div className="contact-form-card">
              {contactError && <div className="alert alert-error">{contactError}</div>}
              {contactSuccess && <div className="alert alert-success">{contactSuccess}</div>}
              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={contactForm.name}
                    onChange={handleContactChange}
                    required
                    minLength="2"
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    className="form-control"
                    value={contactForm.subject}
                    onChange={handleContactChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    className="form-control"
                    rows="5"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

