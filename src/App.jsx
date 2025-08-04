import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'testimonials':
        return <TestimonialsPage />;
      case 'contact':
        return <ContactPage />;
      case 'quote':
        return <QuotePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <div className="logo-container">
            <img src="/millennium-logo-official.png" alt="Millennium Roofing" className="header-logo" />
            <span className="tagline">Professional Roofing Solutions Since 2004</span>
          </div>
          <nav className="nav">
            <a 
              href="#" 
              className={currentPage === 'home' ? 'active' : ''} 
              onClick={() => setCurrentPage('home')}
            >
              Home
            </a>
            <a 
              href="#" 
              className={currentPage === 'about' ? 'active' : ''} 
              onClick={() => setCurrentPage('about')}
            >
              About
            </a>
            <a 
              href="#" 
              className={currentPage === 'services' ? 'active' : ''} 
              onClick={() => setCurrentPage('services')}
            >
              Services
            </a>
            <a 
              href="#" 
              className={currentPage === 'projects' ? 'active' : ''} 
              onClick={() => setCurrentPage('projects')}
            >
              Projects
            </a>
            <a 
              href="#" 
              className={currentPage === 'testimonials' ? 'active' : ''} 
              onClick={() => setCurrentPage('testimonials')}
            >
              Testimonials
            </a>
            <a 
              href="#" 
              className={currentPage === 'contact' ? 'active' : ''} 
              onClick={() => setCurrentPage('contact')}
            >
              Contact
            </a>
            <a 
              href="#" 
              className={`quote-btn ${currentPage === 'quote' ? 'active' : ''}`} 
              onClick={() => setCurrentPage('quote')}
            >
              Get Quote
            </a>
          </nav>
        </div>
      </header>

      <main>
        {renderPage()}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <img src="/millennium-logo-official.png" alt="Millennium Roofing" className="footer-logo" />
            <h3>Millennium Roofing (Pty) Ltd</h3>
            <p>Professional roofing solutions since 2004</p>
            <p>Consistently rated in the top 10 companies over the last 10 years</p>
          </div>
          
          <div className="footer-section">
            <h4>Contact Information</h4>
            <p>📍 Gauteng, North-West, Limpopo, Mpumalanga</p>
            <p>📞 Contact us for your roofing needs</p>
            <p>✉️ Professional consultation available</p>
          </div>
          
          <div className="footer-section">
            <h4>Find us on</h4>
            <div className="social-links">
              <a href="#" className="social-link">📘 Facebook</a>
              <a href="#" className="social-link">💼 LinkedIn</a>
              <a href="#" className="social-link">📷 Instagram</a>
              <a href="#" className="social-link">📺 YouTube</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Millennium Roofing (Pty) Ltd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

const HomePage = () => (
  <div className="page">
    <section className="hero">
      <div className="hero-content">
        <div className="hero-logo-container">
          <img src="/millennium-logo-official.png" alt="Millennium Roofing" className="hero-logo" />
        </div>
        <h1>Your Trusted Roofing Partner Since 2004</h1>
        <p>Exceptional service and superior truss design make us serious contenders in the market. Consistently rated in the top 10 companies over the last 10 years.</p>
        <div className="hero-buttons">
          <button className="btn-primary">Get Free Quote</button>
          <button className="btn-secondary">Our Services</button>
        </div>
      </div>
    </section>

    <section className="stats">
      <div className="stat-card">
        <h3>Top 3</h3>
        <p>Roofing Company in South Africa 2013</p>
      </div>
      <div className="stat-card">
        <h3>Top 10</h3>
        <p>for Last 10 Years</p>
      </div>
      <div className="stat-card">
        <h3>19+</h3>
        <p>Years of Experience Since 2004</p>
      </div>
      <div className="stat-card">
        <h3>1000+</h3>
        <p>Serving Homeowners to Large Developers</p>
      </div>
    </section>

    <section className="services-preview">
      <div className="section-header">
        <img src="/millennium-logo-official.png" alt="Millennium Roofing" className="section-logo" />
        <h2>Our Products and Services</h2>
        <p>At Millennium Roofing, we provide a comprehensive range of products and services to meet all your roofing needs.</p>
      </div>
      
      <div className="services-grid">
        <div className="service-card">
          <div className="service-icon">🏗️</div>
          <h3>Timber Roof Structures</h3>
          <p>Expert design and manufacturing of premium timber roof structures using SABS/SATAS approved materials.</p>
        </div>
        <div className="service-card">
          <div className="service-icon">🏠</div>
          <h3>Complete Roofing Solutions</h3>
          <p>Comprehensive packages including flashings, fascias, barge boards, and architectural finishing details.</p>
        </div>
        <div className="service-card">
          <div className="service-icon">✅</div>
          <h3>Quality Assurance</h3>
          <p>ITC-SA membership ensuring adherence to highest quality standards with annual facility audits.</p>
        </div>
        <div className="service-card">
          <div className="service-icon">📋</div>
          <h3>ITC A19 Engineers Certificate</h3>
          <p>We facilitate and provide clients with necessary certification for roofing projects.</p>
        </div>
      </div>
    </section>
  </div>
);

const AboutPage = () => (
  <div className="page">
    <section className="page-header">
      <h1>About Millennium Roofing</h1>
      <p>Building excellence since 2004</p>
    </section>
    
    <section className="about-content">
      <div className="about-text">
        <h2>Our Story</h2>
        <p>Since 2004, Millennium Roofing has been at the forefront of the South African roofing industry. We've built our reputation on exceptional service, superior truss design, and unwavering commitment to quality.</p>
        
        <h3>Industry Recognition</h3>
        <ul>
          <li>Top 3 Roofing Company in South Africa (2013)</li>
          <li>Consistently rated in the top 10 companies over the last 10 years</li>
          <li>Over 1000 successful projects completed</li>
          <li>19+ years of industry experience</li>
        </ul>
        
        <h3>Our Expertise</h3>
        <p>We specialize in timber roof structures, complete roofing solutions, and provide comprehensive certification services. Our team uses only SABS/SATAS approved materials and maintains ITC-SA membership for quality assurance.</p>
      </div>
    </section>
  </div>
);

const ServicesPage = () => (
  <div className="page">
    <section className="page-header">
      <h1>Our Services</h1>
      <p>Comprehensive roofing solutions for all your needs</p>
    </section>
    
    <section className="services-detailed">
      <div className="service-detail">
        <h2>Timber Roof Structures</h2>
        <ul>
          <li>Custom truss design and manufacturing</li>
          <li>SABS/SATAS approved materials</li>
          <li>Professional installation services</li>
          <li>Quality assurance and certification</li>
        </ul>
      </div>
      
      <div className="service-detail">
        <h2>Complete Roofing Solutions</h2>
        <ul>
          <li>Roof covering installation</li>
          <li>Flashings and waterproofing</li>
          <li>Fascias and barge boards</li>
          <li>Architectural finishing details</li>
        </ul>
      </div>
      
      <div className="service-detail">
        <h2>Quality Assurance</h2>
        <ul>
          <li>ITC-SA certified processes</li>
          <li>Annual facility audits</li>
          <li>Quality control at every stage</li>
          <li>Compliance with industry standards</li>
        </ul>
      </div>
      
      <div className="service-detail">
        <h2>ITC A19 Engineers Certificate</h2>
        <ul>
          <li>Professional engineering certification</li>
          <li>Compliance documentation</li>
          <li>Project approval facilitation</li>
          <li>Technical support and consultation</li>
        </ul>
      </div>
    </section>
  </div>
);

const ProjectsPage = () => (
  <div className="page">
    <section className="page-header">
      <h1>Our Projects</h1>
      <p>Showcasing our expertise across various roofing solutions</p>
    </section>
    
    <section className="projects-gallery">
      <div className="project-card">
        <h3>Residential Projects</h3>
        <p>Custom timber roof structures for homes and residential developments.</p>
      </div>
      <div className="project-card">
        <h3>Commercial Buildings</h3>
        <p>Large-scale roofing solutions for commercial and industrial properties.</p>
      </div>
      <div className="project-card">
        <h3>Roof Additions</h3>
        <p>Expert additions and extensions to existing roof structures.</p>
      </div>
      <div className="project-card">
        <h3>Maintenance & Repairs</h3>
        <p>Professional maintenance and repair services for all roof types.</p>
      </div>
    </section>
  </div>
);

const TestimonialsPage = () => (
  <div className="page">
    <section className="page-header">
      <h1>Client Testimonials</h1>
      <p>What our clients say about our services</p>
    </section>
    
    <section className="testimonials">
      <div className="testimonial">
        <p>"Excellent service and quality workmanship. Millennium Roofing delivered exactly what they promised."</p>
        <cite>- Satisfied Client</cite>
      </div>
      <div className="testimonial">
        <p>"Professional team with great attention to detail. Highly recommended for any roofing project."</p>
        <cite>- Happy Customer</cite>
      </div>
      <div className="testimonial">
        <p>"Top quality materials and expert installation. Great value for money."</p>
        <cite>- Repeat Client</cite>
      </div>
    </section>
  </div>
);

const ContactPage = () => (
  <div className="page">
    <section className="page-header">
      <h1>Contact Us</h1>
      <p>Get in touch for your roofing needs</p>
    </section>
    
    <section className="contact-info">
      <div className="contact-details">
        <h2>Get In Touch</h2>
        <p>📍 Service Areas: Gauteng, North-West, Limpopo, Mpumalanga</p>
        <p>📞 Contact us for professional consultation</p>
        <p>✉️ Email us for detailed quotes</p>
        
        <h3>Business Hours</h3>
        <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
        <p>Saturday: 8:00 AM - 1:00 PM</p>
        <p>Sunday: Closed</p>
      </div>
    </section>
  </div>
);

const QuotePage = () => (
  <div className="page">
    <section className="page-header">
      <h1>Get Your Free Quote</h1>
      <p>Tell us about your roofing project</p>
    </section>
    
    <section className="quote-form-section">
      <form className="quote-form">
        <div className="form-section">
          <h3>Account Information</h3>
          <div className="form-row">
            <input type="text" placeholder="Account/Customer Name" required />
            <input type="text" placeholder="Phone" required />
          </div>
          <div className="form-row">
            <input type="text" placeholder="Street Address" required />
            <input type="text" placeholder="City" required />
          </div>
          <div className="form-row">
            <input type="text" placeholder="State/Province" value="Gauteng" />
            <input type="text" placeholder="ZIP/Postal Code" />
          </div>
        </div>

        <div className="form-section">
          <h3>Contact Person</h3>
          <div className="form-row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>
          <div className="form-row">
            <input type="email" placeholder="Email" required />
            <input type="tel" placeholder="Mobile Phone" required />
          </div>
        </div>

        <div className="form-section">
          <h3>Project Information</h3>
          <div className="form-row">
            <input type="text" placeholder="Project Name/Topic" required />
            <input type="text" placeholder="Purchase Timeframe" />
          </div>
          <textarea placeholder="Project Description and Requirements" rows="4"></textarea>
        </div>

        <div className="form-section">
          <h3>Design Information</h3>
          <div className="form-row">
            <select>
              <option>Roof Cover Type</option>
              <option>Corbel</option>
              <option>Cantilever</option>
              <option>Attics</option>
              <option>Scissor</option>
              <option>Piggy Back</option>
              <option>Site Splice</option>
              <option>Exposed</option>
            </select>
            <input type="text" placeholder="Roof Pitch" />
          </div>
          <div className="form-row">
            <select>
              <option>Ceiling Type</option>
              <option>Direct</option>
              <option>Suspended</option>
            </select>
            <input type="number" placeholder="Building Quantity" />
          </div>
          <div className="checkbox-group">
            <label><input type="checkbox" /> Floor Plan</label>
            <label><input type="checkbox" /> Roof Plan</label>
            <label><input type="checkbox" /> Sections</label>
            <label><input type="checkbox" /> Elevations</label>
          </div>
        </div>

        <button type="submit" className="btn-primary">Submit Quote Request</button>
      </form>
    </section>
  </div>
);

export default App;

