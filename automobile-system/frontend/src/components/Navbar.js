import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAnchorClick = (e, hash) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🚗 Automobile System
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Home</Link>
          <a href="#about" className="navbar-link" onClick={(e) => handleAnchorClick(e, '#about')}>About Us</a>
          <a href="#services" className="navbar-link" onClick={(e) => handleAnchorClick(e, '#services')}>Our Services</a>
          <a href="#contact" className="navbar-link" onClick={(e) => handleAnchorClick(e, '#contact')}>Contact Us</a>
          {user ? (
            <>
              {user.role === 'ADMIN' ? (
                <Link to="/admin" className="navbar-link">Admin Dashboard</Link>
              ) : (
                <Link to="/user" className="navbar-link">User Dashboard</Link>
              )}
              <span className="navbar-user">Welcome, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

