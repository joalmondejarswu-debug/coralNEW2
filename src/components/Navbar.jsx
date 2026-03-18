import React from 'react';
import { Link } from 'react-router-dom'; // Import Link
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo-container">
        {/* Wrapped the logo in a Link pointing to "/" */}
        <Link to="/">
          <img src={logo} alt="CoralPoint Gardens Logo" className="navbar-logo" />
        </Link>
      </div>

      <nav>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/accommodation">Accommodation</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;