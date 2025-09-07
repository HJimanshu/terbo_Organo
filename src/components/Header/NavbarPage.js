import React, { useState, useRef, useEffect,useMemo} from 'react';
import './NavbarPage.css';
import LocationSelector from '../Location/LocationPage';
import AuthPage from '../AuthPage/AuthPage';
// import logo from "../assets/image/logo.png";
import logo from "../assets/image/logo-1.png";
// import logo from "../assets/image/logo-2.png";
// import logo from "../assets/image/web-logo.png";

const TypewriterText = () => {
   const phrases = useMemo(() => [
    "Your Daily Dose of Organic Goodness",
    "Pure by Nature, Powered by the Himalayas",
    "Pure. Fresh. Organic."
  ], []);
  
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    if (currentIndex === phrases[currentPhraseIndex].length && !isDeleting) {
      // Pause at the end of typing
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }
    
    if (isDeleting && currentIndex === 0) {
      // Move to next phrase after deleting
      setIsDeleting(false);
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      setTypingSpeed(100);
      return;
    }

    const timer = setTimeout(() => {
      if (isDeleting) {
        setCurrentText(phrases[currentPhraseIndex].substring(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
        setTypingSpeed(50); // Faster when deleting
      } else {
        setCurrentText(phrases[currentPhraseIndex].substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting, currentPhraseIndex, phrases, typingSpeed]);

  return <span className="typewriter-text">{currentText}</span>;
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  // Refs for detecting outside clicks
  const menuRef = useRef(null);
  const authModalRef = useRef(null);

  const openAuthModal = () => {
    setIsAuthModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutsideMenu = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && 
          !event.target.closest('.mobile-menu-btn')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutsideMenu);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutsideMenu);
    };
  }, []);

  // Close auth modal when clicking outside
  useEffect(() => {
    const handleClickOutsideAuthModal = (event) => {
      if (authModalRef.current && !authModalRef.current.contains(event.target)) {
        closeAuthModal();
      }
    };

    if (isAuthModalOpen) {
      document.addEventListener('mousedown', handleClickOutsideAuthModal);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutsideAuthModal);
    };
  }, [isAuthModalOpen]);

  return (
    <>
      <nav className="navbar">
        {/* Top navigation bar */}
        <div className="top-nav">
          <div className="nav-brand">
           
            <span className="brand-name">
        <img src={logo} alt="Tribo Organo Logo" style={{ height: "80px",width:"250px" }} />
      </span>
      <div className='text'>
         
              <div className="tagline">
                <TypewriterText />
              </div>
            </div>
          </div>
          
          <div className="top-nav-section">
            <div className="location-container">
              <LocationSelector />
            </div>
            
            <div className="top-nav-left">
              <a href="#cart">My Cart</a>
              <a href="#signin" onClick={(e) => { e.preventDefault(); openAuthModal(); }}>Sign in</a>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <div className="main-nav">
          <div className="top-nav-right">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#pricing">Products</a>
            <a href="#shop">Shop</a>
            <a href="#services">Services</a>
          </div>

          <div className="nav-search">
            <input type="text" placeholder="Search for Tribo Organo Products..." />
            <button type="button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <button className="contact-btn">Contact Us</button>

          {/* Mobile menu button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile menu with ref for outside click detection */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`} ref={menuRef}>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact us</a>
          <a href="#cart">My Cart</a>
          <a href="#signin" onClick={(e) => { e.preventDefault(); openAuthModal(); setIsMenuOpen(false); }}>Sign in</a>
        </div>
      </nav>

      {/* Auth Modal with ref for outside click detection */}
      {isAuthModalOpen && (
        <div className="auth-modal-overlay">
          <div className="auth-modal-container" ref={authModalRef}>
            <button className="auth-modal-close" onClick={closeAuthModal}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <AuthPage />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;