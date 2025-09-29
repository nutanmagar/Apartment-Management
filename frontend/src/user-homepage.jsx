import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Notifications, AccountCircle } from '@mui/icons-material';
import axios from 'axios';
import './HomePage.css';

const HomePage = () => {
  const [recentPosts, setRecentPosts] = useState([]);
  const [loadingNotices, setLoadingNotices] = useState(true);
  const [userName, setUserName] = useState(''); // 🔹 Name state

  useEffect(() => {
    // Fetch recent notices
    const fetchNotices = async () => {
      try {
        const res = await axios.get('/api/notices');
        setRecentPosts(res.data.slice(0, 2));
      } catch (err) {
        console.error('Failed to fetch notices:', err);
      } finally {
        setLoadingNotices(false);
      }
    };

    // Fetch user name by email
    const fetchUserName = async () => {
      const email = localStorage.getItem('email');
      if (email) {
        try {
          const res = await axios.get(`http://localhost:5000/api/users/${email}`);
          setUserName(res.data.name);
        } catch (err) {
          console.error('Failed to fetch user name:', err);
        }
      }
    };

    fetchNotices();
    fetchUserName();
  }, []);

  const services = [
    { name: 'Bill', icon: '📊', path: '/bills' },
    { name: 'Complaints', icon: '📮', path: '/complaints' },
    { name: 'Notice Board', icon: '📋', path: '/NoticeBoard' },
    { name: 'Directory', icon: '📇', path: '/directory' },
    { name: 'Services', icon: '🛎️', path: '/services' },
    { name: 'Notification', icon: '🔔', path: '/NotificationPage' }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Harmony Residences</h1>
          <p className="hero-subtitle">Experience Luxury Urban Living</p>
        </div>
      </div>

      {/* Top Navigation */}
      <nav className="top-nav">
        <div className="user-profile">
          {/*<Notifications className="nav-icon" />*/}
          <div className="user-badge">
            <AccountCircle className="user-avatar" />
            <span className="user-name">{userName || 'Resident'}</span>
          </div>
        </div>
      </nav>
{/* Image Slider (from LandingPage) */}
<section className="slider-section">
  <div className="slider-container">
    <div className="slider">
      <img 
        src="https://www.shutterstock.com/shutterstock/photos/2026601903/display_1500/stock-photo-residential-multistory-apartment-buildings-with-city-road-at-rajarhat-area-of-kolkata-india-2026601903.jpg" 
        alt="Apartment exterior" 
        className="slide active" 
      />
      <img 
        src="https://static.asianpaints.com/content/dam/asianpaintsbeautifulhomes/home-decor-advice/guides-and-how-tos/how-to-decorate-your-house-in-traditional-south-indian-style/wood-and-brass-swing-design.jpg" 
        alt="Luxury interior" 
        className="slide" 
      />
      <img 
        src="https://thumbs.dreamstime.com/b/children-playground-made-wood-was-damaged-children-playground-was-damaged-123239592.jpg" 
        alt="Amenities" 
        className="slide" 
      />
    </div>
  </div>
</section>

      {/* Main Content */}
      <main className="main-content">

        {/* Services Grid */}
        <section className="services-section">
          <h2 className="section-heading">Community Services</h2>
          <div className="services-grid">
            {services.map((service) =>
              service.path ? (
                <Link key={service.name} to={service.path} className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="service-title">{service.name}</h3>
                </Link>
              ) : (
                <div key={service.name} className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="service-title">{service.name}</h3>
                </div>
              )
            )}
          </div>
        </section>


        {/* Updates Section */}
        <section className="updates-section">
          <h2 className="section-heading">Recent Updates</h2>
          <div className="updates-grid">
            {loadingNotices ? (
              <p>Loading updates...</p>
            ) : recentPosts.length > 0 ? (
              recentPosts.map((post) => (
                <article key={post.id} className="update-card">
                  <div className="update-header">
                    <h3 className="update-title">{post.title}</h3>
                    <time className="update-time">{post.date}</time>
                  </div>
                  <p className="update-content">{post.content}</p>
                </article>
              ))
            ) : (
              <p>No recent updates.</p>
            )}
          </div>
        </section>

        {/* About Section */}
        <section className="about-section">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-heading">About Our Community</h2>
              <p className="about-description">
              Welcome to Harmony Residence, where comfort meets convenience. Located in the heart of a vibrant community,
               we offer a modern, safe, and welcoming environment for individuals and families alike. 
               Our residences are designed to provide you with everything you need for a peaceful and fulfilling living experience.
               With the following functionalities:
              </p>
              <ul className="amenities-list">
                <li className="amenity-item"><span className="amenity-icon">🏊‍♂️</span><span>Infinity Pool</span></li>
                <li className="amenity-item"><span className="amenity-icon">🏋️‍♀️</span><span>Fitness Center</span></li>
                <li className="amenity-item"><span className="amenity-icon">🌿</span><span>Green Spaces</span></li>
                <li className="amenity-item"><span className="amenity-icon">🛡️</span><span>Smart Security</span></li>
              </ul>
              <p> Harmony Residence is more than just a place to live — it's a place to thrive. 
                Whether you're looking for a cozy one-bedroom apartment or a spacious family unit, we are committed to providing you with the highest quality living space and exceptional service.
                </p>
                <p>
                 Join our community and experience the perfect balance of peace, security, and convenience.

For any inquiries or assistance, feel free to reach out to us!</p>


            </div>
            <div className="about-gallery">
              <div className="gallery-item main-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80)' }}></div>
              <div className="gallery-grid">
                <div className="gallery-item" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80)' }}></div>
                <div className="gallery-item" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1576941089067-2de3c901e126?ixlib=rb-1.2.1&auto=format&fit=crop&w=1352&q=80)' }}></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      {/* Footer (from LandingPage) */}
<footer className="main-footer">
  <div className="footer-grid">
    <div className="footer-section">
      <h3>Location</h3>
      <p>Harmony Residence<br/>
         Siddhivinayak Road<br/>
         Mumbai - 400001</p>
      <div className="map-embed">
        <iframe 
          title="location-map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160984983!2d72.74109916439682!3d19.082197839032376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63b4b1d6977%3A0xdea8b5d664267e30!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1682341234567!5m2!1sen!2sin" 
          style={{border:0}}
          allowFullScreen="" 
          loading="lazy">
        </iframe>
      </div>
    </div>

    <div className="footer-section">
      <h3>Contact</h3>
      <h4>Email: harmonyresidence@gmail.com</h4>
<h4>Phone: +91 1055690257</h4>
    </div>

    <div className="footer-section">
      <h3>Connect With Us</h3>
      <div className="social-links">
        {/* Instagram */}
        <a href="https://instagram.com/harmony_residences" target="_blank" rel="noopener noreferrer" className="social-link instagram">
          <span className="social-icon"></span>
          <span className="social-name">Instagram</span>
        </a>
        {/* Twitter */}
        <a href="https://twitter.com/HarmonyResidences" target="_blank" rel="noopener noreferrer" className="social-link twitter">
          <span className="social-icon"></span>
          <span className="social-name">Twitter</span>
        </a>
        {/* Email */}
        <a href="mailto:info@harmony-residences.com" className="social-link email">
          <span className="social-icon"></span>
          <span className="social-name">Email</span>
        </a>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <p>&copy; {new Date().getFullYear()} Harmony residences. All rights reserved.</p>
  </div>
</footer>

      <footer className="bottom-nav">
        <Link to="/user-homepage" className="nav-item">
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Home</span>
        </Link>
        <Link to="/feed" className="nav-item">
          <span className="nav-icon">📰</span>
          <span className="nav-label">Feed</span>
        </Link>
        <Link to="/user-profile2" className="nav-item">
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </Link>
      </footer>
      
    </div>
  );
};

export default HomePage;
