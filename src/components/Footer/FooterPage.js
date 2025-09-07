import React, { useState } from 'react';
import './FooterPage.css';
import logo from "../assets/image/logo-1.png";


const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  // Function to handle internal link clicks
  const handleInternalLink = (e, section) => {
    e.preventDefault();
    // In a real app, you would navigate to the section
    console.log(`Navigating to ${section}`);
    // For demo purposes, we'll just log to console
  };

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-container">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-brand">
              <div className="footer-logo">
                {/* <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 11L6.5 7H17.5L19 11M5 11H3V18H5V11ZM19 11H21V18H19V11M5 11V18H19V11M19 11H5M8 14H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg> */}
                <span className="brand-name">
                        <img src={logo} alt="Tribo Organo Logo" style={{ height: "80px",width:"250px" }} />
                      </span>
              </div>
              <p className="footer-description">
                Your trusted partner for organic products. We deliver quality and sustainability right to your doorstep.
              </p>
              <div className="footer-social">
  <button aria-label="Facebook" className="social-btn facebook">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  </button>
  <button aria-label="Twitter" className="social-btn twitter">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#1DA1F2" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>
  </button>
  <button aria-label="Instagram" className="social-btn instagram">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="url(#instagram-gradient)" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="instagram-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.280.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  </button>
  <button aria-label="LinkedIn" className="social-btn linkedin">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  </button>
</div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><button onClick={(e) => handleInternalLink(e, 'home')}>Home</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'about')}>About Us</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'shop')}>Shop</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'services')}>Services</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'products')}>Products</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'contact')}>Contact Us</button></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3>Our Services</h3>
            <ul className="footer-links">
              <li><button onClick={(e) => handleInternalLink(e, 'delivery')}>Fast Delivery</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'organic')}>Organic Products</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'support')}>Customer Support</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'returns')}>Easy Returns</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'quality')}>Quality Assurance</button></li>
              <li><button onClick={(e) => handleInternalLink(e, 'membership')}>Membership Program</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact Information</h3>
            <div className="footer-contact">
              <div className="contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.657 16.657L13.414 20.9C13.2284 21.0855 12.9777 21.1908 12.715 21.1908C12.4523 21.1908 12.2016 21.0855 12.016 20.9L7.757 16.657C6.35785 15.2579 5.33482 13.521 4.775 11.609C4.21518 9.69702 4.13601 7.66981 4.545 5.709C4.954 3.74819 5.83815 1.91094 7.115 0.375C7.23927 0.128625 7.46457 -0.0417492 7.72056 -0.0666793C7.97655 -0.0916094 8.22868 0.0320532 8.392 0.25L11.293 3.151C11.3852 3.255 11.4513 3.37867 11.4861 3.51232C11.5209 3.64597 11.5235 3.786 11.493 3.921L10.531 7.773C10.4972 7.89777 10.4993 8.02875 10.5371 8.15216C10.5749 8.27557 10.647 8.38691 10.746 8.474L13.535 10.949C13.6738 11.0664 13.851 11.1275 14.033 11.1206C14.215 11.1138 14.3874 11.0395 14.516 10.912L17.758 7.67C17.968 7.50668 18.244 7.45605 18.5 7.534C19.091 7.723 19.654 7.989 20.172 8.323C20.6899 8.657 21.1574 9.05563 21.562 9.508C21.9666 9.96037 22.3044 10.4622 22.566 11C22.644 11.256 22.5933 11.532 22.43 11.742L19.588 15.207C19.5009 15.306 19.3896 15.3781 19.2662 15.4159C19.1428 15.4537 19.0118 15.4558 18.887 15.422L15.035 14.46C14.9 14.4295 14.76 14.4321 14.6263 14.4669C14.4927 14.5017 14.369 14.5678 14.265 14.66L11.79 17.449C11.7029 17.548 11.6286 17.7204 11.6217 17.9024C11.6149 18.0844 11.676 18.2616 11.793 18.4L14.268 21.189C14.4853 21.3523 14.6089 21.6044 14.584 21.8604C14.5591 22.1164 14.3887 22.3417 14.142 22.466C12.6061 23.7428 10.7689 24.6269 8.808 25.036C6.84719 25.445 4.81998 25.3658 2.908 24.805C0.996016 24.2442 -0.740943 23.2201 -2.14 21.821L-5.383 18.579C-5.51055 18.4504 -5.58482 18.278 -5.59165 18.096C-5.59848 17.914 -5.53742 17.7368 -5.420 17.598L-2.945 14.809C-2.85295 14.705 -2.78687 14.5813 -2.75207 14.4477C-2.71727 14.314 -2.71471 14.174 -2.745 14.039L-3.707 10.187C-3.74077 10.0622 -3.73867 9.93125 -3.70087 9.80784C-3.66307 9.68443 -3.591 9.57309 -3.492 9.485L-0.607 6.6C-0.389053 6.43668 -0.139749 6.38605 0.116 6.464C1.077 6.763 2.078 6.908 3.083 6.894C3.838 6.894 4.587 6.807 5.317 6.637L8.392 3.562C8.607 3.347 8.921 3.263 9.213 3.343C9.505 3.423 9.73 3.654 9.795 3.954C9.965 4.684 10.052 5.433 10.052 6.188C10.066 7.193 9.921 8.194 9.622 9.155C9.544 9.411 9.3933 9.636 9.188 9.8L6.343 12.645C6.17968 12.8083 6.12905 13.084 6.207 13.34C6.541 14.358 7.038 15.311 7.679 16.161L12 11.84L16.321 16.161C17.171 16.802 18.124 17.299 19.142 17.633C19.398 17.711 19.6737 17.6603 19.837 17.497L22.682 14.652C22.846 14.4467 23.071 14.296 23.327 14.218C24.288 13.919 25.289 13.774 26.294 13.788C27.049 13.788 27.798 13.875 28.528 14.045L31.603 17.120C31.903 17.185 32.134 17.41 32.214 17.702C32.294 17.994 32.21 18.308 31.995 18.523L28.92 21.598C28.75 21.768 28.525 21.873 28.284 21.894C27.279 21.908 26.278 21.763 25.317 21.464C24.357 21.165 23.448 20.717 22.626 20.137L18.579 24.184C17.18 25.5839 15.4439 26.6079 13.532 27.1688C11.62 27.7296 9.59279 27.8088 7.632 27.4C5.67119 26.991 4.03494 25.6269 2.999 23.707L7.243 19.463C8.098 20.104 9.051 20.601 10.069 20.935C10.325 21.013 10.454 21.292 10.376 21.548C10.298 21.804 10.019 21.933 9.763 21.855C8.645 21.501 7.602 20.945 6.686 20.215L1.722 25.179C3.641 26.215 6.007 26.5 8.172 26.5H8.35C10.723 26.5 13.023 25.942 15.088 24.869L19.463 20.494C18.733 21.11 17.902 21.590 17.007 21.914L12.645 26.276C14.709 27.348 17.009 27.907 19.382 27.907C21.547 27.907 23.913 27.622 25.832 26.586L30.796 21.622C30.066 20.706 29.51 19.663 29.156 18.545C29.078 18.289 29.207 18.01 29.463 17.932C29.719 17.854 29.998 17.983 30.076 18.239C30.43 19.357 30.986 20.4 31.716 21.316L26.752 26.28C28.671 25.244 30.5 23.5 30.5 23.5C32.5 21.5 33.5 19.5 33.5 17.5C33.5 15.5 32.5 13.5 30.5 11.5C28.5 9.5 26.5 8.5 24.5 8.5C22.5 8.5 20.5 9.5 18.5 11.5C16.5 13.5 15.5 15.5 15.5 17.5C15.5 19.5 16.5 21.5 18.5 23.5C18.5 23.5 20.244 25.329 21.28 27.248L16.316 32.212C15.4 31.482 14.357 30.926 13.239 30.572C12.983 30.494 12.704 30.623 12.626 30.879C12.548 31.135 12.677 31.414 12.933 31.492C14.051 31.846 15.094 32.402 16.010 33.132L11.046 38.096C9.127 37.06 7.5 35.5 7.5 35.5C5.5 33.5 4.5 31.5 4.5 29.5C4.5 27.5 5.5 25.5 7.5 23.5C9.5 21.5 11.5 20.5 13.5 20.5C15.5 20.5 17.5 21.5 19.5 23.5C21.5 25.5 22.5 27.5 22.5 29.5C22.5 31.5 21.5 33.5 19.5 35.5C19.5 35.5 17.94 37.127 16.021 38.163L11.057 33.199C11.787 32.283 12.343 31.24 12.697 30.122H12.696Z" fill="currentColor"/>
                </svg>
                <span>123 Organic Street, Green City, GC 12345</span>
              </div>
              <div className="contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12C22 10.6868 21.7413 9.38642 21.2388 8.17317C20.7362 6.95991 19.9997 5.85752 19.0711 4.92893C18.1425 4.00035 17.0401 3.26375 15.8268 2.7612C14.6136 2.25866 13.3132 2 12 2C10.6868 2 9.38642 2.25866 8.17317 2.7612C6.95991 3.26375 5.85752 4.00035 4.92893 4.92893C4.00035 5.85752 3.26375 6.95991 2.7612 8.17317C2.25866 9.38642 2 10.6868 2 12C2 13.3132 2.25866 14.6136 2.7612 15.8268C3.26375 17.0401 4.00035 18.1425 4.92893 19.0711C5.85752 19.9997 6.95991 20.7362 8.17317 21.2388C9.38642 21.7413 10.6868 22 12 22C13.3132 22 14.6136 21.7413 15.8268 21.2388C17.0401 20.7362 18.1425 19.9997 19.0711 19.0711C19.9997 18.1425 20.7362 17.0401 21.2388 15.8268C21.7413 14.6136 22 13.3132 22 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>support@triboorgano.com</span>
              </div>
              <div className="contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 4H9L11 9L8.5 10.5C9.57084 12.6715 11.3285 14.4292 13.5 15.5L15 13L20 15V19C20 19.5304 19.7893 20.0391 19.4142 20.4142C19.0391 20.7893 18.5304 21 18 21C14.0993 20.763 10.4202 19.1065 7.65683 16.3432C4.8935 13.5798 3.23705 9.90074 3 6C3 5.46957 3.21071 4.96086 3.58579 4.58579C3.96086 4.21071 4.46957 4 5 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-section">
            <h3>Newsletter</h3>
            <p className="footer-newsletter-text">
              Subscribe to our newsletter for the latest organic products and exclusive offers.
            </p>
            <form className="footer-newsletter" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
            {subscribed && <p className="subscription-success">Thank you for subscribing!</p>}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="footer-bottom-content">
            <p>&copy; {new Date().getFullYear()} Tribo Organo. All rights reserved.</p>
            <div className="footer-legal">
              <button onClick={(e) => handleInternalLink(e, 'privacy')}>Privacy Policy</button>
              <button onClick={(e) => handleInternalLink(e, 'terms')}>Terms of Service</button>
              <button onClick={(e) => handleInternalLink(e, 'cookies')}>Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;