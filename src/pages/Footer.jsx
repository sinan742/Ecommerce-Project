import React from 'react';
import './Footer.css'; 
import { FaFacebook} from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section about">
          <h4>About Us</h4>
          <p>
            Welcome to Beyond the Pitch, your ultimate destination for all things footballs! We are more than just a store; we are a collective of football enthusiasts dedicated to bringing you the highest quality footballs from around the globe.
          </p>
        </div>
        <div className="footer-section links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/about">About</a></li>
            
          </ul>
        </div>
        <div className="footer-section social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook/>
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
              <FaSquareTwitter/>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin/>

            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Beyond the Pitch. All Rights Reserved.</p>
        <div className="footer-legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;