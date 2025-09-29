import { Link } from 'react-router-dom';
import './landingpage.css';

const Landpage = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Skyline Residences</h1>
          <p className="hero-subtitle">Experience Luxury Urban Living</p>
        </div>
      </div>

      {/* Top Navigation */}
      <nav className="top-nav">
        <div className="user-profile">
          <Link to="/MultiLogin" className="login-link">Resident Login</Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Image Slider */}
        <section className="slider-section">
          <div className="slider-container">
            <div className="slider">
              <img 
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6" 
                alt="Apartment exterior" 
                className="slide active" 
              />
              <img 
                src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf" 
                alt="Luxury interior" 
                className="slide" 
              />
              <img 
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914" 
                alt="Amenities" 
                className="slide" 
              />
            </div>
          </div>
        </section>

        {/* Apartment Information */}
        <section className="apartment-info">
          <div className="info-container">
            <div className="info-text">
              <h2 className="section-heading">Premium Urban Living Spaces</h2>
              <div className="highlight-grid">
                <div className="highlight-card">
                  <h3>Modern Design</h3>
                  <p>Architecturally stunning spaces with floor-to-ceiling windows</p>
                </div>
                <div className="highlight-card">
                  <h3>Smart Home Features</h3>
                  <p>Integrated home automation system with app control</p>
                </div>
                <div className="highlight-card">
                  <h3>Green Living</h3>
                  <p>LEED-certified building with energy-efficient systems</p>
                </div>
                <div className="highlight-card">
                  <h3>24/7 Security</h3>
                  <p>Biometric access and professional security staff</p>
                </div>
              </div>
              <div className="description-box">
                <p>
                  Located in the heart of the city, Skyline Residences offers:
                  <ul className="amenities-list">
                    <li>1-4 bedroom luxury apartments</li>
                    <li>Private balconies with city views</li>
                    <li>Heated floors and premium finishes</li>
                    <li>On-site concierge services</li>
                  </ul>
                </p>
              </div>
            </div>
            <div className="info-image">
              <img 
                src="https://images.unsplash.com/photo-1576941089067-2de3c901e126" 
                alt="Apartment lounge" 
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>Location</h3>
            <p>123 Luxury Avenue<br/>
               Downtown District<br/>
               Metro City, MC 12345</p>
            <div className="map-embed">
              <iframe 
                title="location-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d317715.7119169955!2d-0.381785405964735!3d51.52873519756609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2sus!4v1623940170949!5m2!1sen!2sus" 
                style={{border:0}}
                allowFullScreen="" 
                loading="lazy">
              </iframe>
            </div>
          </div>

          <div className="footer-section">
            <h3>Contact</h3>
            <p>Sales: +1 (555) 123-4567<br/>
               Leasing: +1 (555) 765-4321<br/>
               Email: info@skyline-residences.com</p>
          </div>

          <div className="footer-section">
            <h3>Connect With Us</h3>
            <div className="social-links">
              <a href="https://instagram.com/skyline_residences" target="_blank" rel="noopener noreferrer" className="social-link instagram">
                <span className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </span>
                <span className="social-name">Instagram</span>
              </a>
              
              <a href="https://twitter.com/SkylineResidences" target="_blank" rel="noopener noreferrer" className="social-link twitter">
                <span className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </span>
                <span className="social-name">Twitter</span>
              </a>
              
              <a href="mailto:info@skyline-residences.com" className="social-link email">
                <span className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/>
                  </svg>
                </span>
                <span className="social-name">Email</span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Skyline Residences. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landpage;