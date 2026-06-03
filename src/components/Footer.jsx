import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Info */}
          <div className="footer__col footer__col--brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-icon">✦</span>
              <span className="footer__logo-text">Fashion<span className="gold-text">Core</span></span>
            </Link>
            <p className="footer__description">
              Fashion Core is a premium fashion destination offering the finest trends from S to 7XL sizes. Inspired by the best of Myntra and Amazon, curated for you.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social-btn" aria-label="Facebook"><FiFacebook /></a>
              <a href="#" className="footer__social-btn" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" className="footer__social-btn" aria-label="Twitter"><FiTwitter /></a>
              <a href="#" className="footer__social-btn" aria-label="Youtube"><FiYoutube /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__title">Shop Categories</h4>
            <ul className="footer__links">
              <li><Link to="/category/frocks">Frocks & Dresses</Link></li>
              <li><Link to="/category/skirts">Elegant Skirts</Link></li>
              <li><Link to="/category/indian-wear">Traditional Indian Wear</Link></li>
              <li><Link to="/category/tshirts">Cool T-Shirts</Link></li>
              <li><Link to="/category/shorts">Casual Shorts</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer__col">
            <h4 className="footer__title">Customer Care</h4>
            <ul className="footer__links">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Size Guide (S - 7XL)</a></li>
              <li><a href="#">Shipping & Delivery</a></li>
              <li><a href="#">Returns & Exchanges</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer__col footer__col--contact">
            <h4 className="footer__title">Get In Touch</h4>
            <div className="footer__contact-info">
              <div className="footer__contact-item">
                <FiMapPin className="footer__contact-icon" />
                <span>104, Fashion Galleria, Connaught Place, New Delhi, India</span>
              </div>
              <div className="footer__contact-item">
                <FiPhone className="footer__contact-icon" />
                <span>+91 98765 43210</span>
              </div>
              <div className="footer__contact-item">
                <FiMail className="footer__contact-icon" />
                <span>support@fashioncore.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Fashion Core. All Rights Reserved. Crafted with ❤️ for modern Indian shopping.
          </p>
          <div className="footer__payment-icons">
            <span className="footer__payment-tag">UPI</span>
            <span className="footer__payment-tag">Cards</span>
            <span className="footer__payment-tag">Net Banking</span>
            <span className="footer__payment-tag">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
