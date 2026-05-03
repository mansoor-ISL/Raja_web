import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Instagram, Linkedin, Twitter, ArrowRight, Play } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// Assets
import hero1 from './assets/arch_hero_1.png';
import hero2 from './assets/arch_hero_2.png';
import project1 from './assets/arch_project_1.png';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleHover = () => setHovered(true);
    const handleUnhover = () => setHovered(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.querySelectorAll('a, button, .work-item').forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleUnhover);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div 
      className={`custom-cursor ${hovered ? 'hover' : ''}`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  );
};

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav-container ${scrolled ? 'scrolled' : ''}`}>
      <div className="brand-logo">
        <div className="logo-triangle"></div>
        <div className="logo-text">ASA ARCHITECTS</div>
      </div>

      <div className="nav-links">
        <a href="#home" className="active">home</a>
        <a href="#about">about us</a>
        <a href="#work">work</a>
        <a href="#projects">projects</a>
        <a href="#awards">awards</a>
        <a href="#contact">contact</a>
      </div>

      {!scrolled && (
        <div style={{ marginTop: 'auto', display: 'flex', gap: '20px', opacity: 0.5 }}>
          <Instagram size={18} />
          <Linkedin size={18} />
          <Twitter size={18} />
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="hero-wrapper" id="home">
    <Swiper
      modules={[Autoplay, Pagination, EffectFade]}
      effect="fade"
      loop={true}
      speed={2500}
      autoplay={{ delay: 8000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="hero-slider"
    >
      <SwiperSlide>
        <div className="slide-bg">
          <img src={hero1} alt="Architecture" />
          <div className="slide-overlay">
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="hero-caption"
            >
              <h1>Crafting <span>Spatial</span> Innovation</h1>
              <p style={{ maxWidth: '500px', fontSize: '18px', opacity: 0.7 }}>We blend architectural excellence with social and environmental consciousness to define Pakistan's skyline.</p>
              <button style={{ background: 'var(--accent-color)', color: 'black', border: 'none', padding: '15px 40px', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                View Works <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="slide-bg">
          <img src={hero2} alt="Interior" />
          <div className="slide-overlay">
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="hero-caption"
            >
              <h1>Timeless <span>Design</span> Excellence</h1>
              <p style={{ maxWidth: '500px', fontSize: '18px', opacity: 0.7 }}>Every space tells a story. We listen to the client and our inner voice to create projects of great worth.</p>
            </motion.div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </section>
);

const App = () => {
  return (
    <div className="app-root">
      <CustomCursor />
      <Navigation />
      
      <main>
        <Hero />

        {/* About Section */}
        <section className="content-section" id="about">
          <span className="section-label">Our Philosophy</span>
          <div className="about-grid">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="about-text"
            >
              <h2>Pioneering visionary architecture since 1979.</h2>
              <p>Founded by brothers Arshad & Shahid Abdulla, ASA has been at the forefront of Pakistan's architectural evolution for over four decades.</p>
              <div style={{ display: 'flex', gap: '40px', marginTop: '60px' }}>
                <div>
                  <h3 style={{ fontSize: '40px', color: 'var(--accent-color)' }}>45+</h3>
                  <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>Years Experience</p>
                </div>
                <div>
                  <h3 style={{ fontSize: '40px', color: 'var(--accent-color)' }}>200+</h3>
                  <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>Notable Projects</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              style={{ position: 'relative' }}
            >
              <img src={project1} alt="Architectural Excellence" style={{ width: '100%', filter: 'grayscale(100%) brightness(0.8)' }} />
              <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', background: 'var(--accent-color)', width: '200px', height: '200px', zIndex: -1 }}></div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="content-section" id="work" style={{ background: '#fcfcfc' }}>
          <span className="section-label">Selected Works</span>
          <div className="work-grid">
            {[
              { img: hero1, cat: 'Residential', name: 'The Concrete House' },
              { img: project1, cat: 'Commercial', name: 'Askari Corporate Tower' },
              { img: hero2, cat: 'Interior', name: 'MCB IT Center' },
              { img: hero1, cat: 'Cultural', name: 'Indus Valley School' },
            ].map((work, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="work-item"
              >
                <div className="image-hover-wrapper">
                  <img src={work.img} alt={work.name} />
                  <div className="work-overlay-info">
                    <button style={{ background: 'white', border: 'none', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Play size={20} fill="black" />
                    </button>
                  </div>
                </div>
                <div className="work-meta">{work.cat}</div>
                <h3 className="work-title">{work.name}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer>
          <div className="footer-grid">
            <div className="footer-col">
              <div className="logo-text" style={{ fontSize: '28px', color: 'var(--accent-color)', marginBottom: '30px' }}>ASA ARCHITECTS.</div>
              <p>Redefining Pakistan's architectural landscape with innovation, integrity, and timeless design.</p>
              <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
                <Instagram size={20} />
                <Linkedin size={20} />
                <Twitter size={20} />
              </div>
            </div>
            
            <div className="footer-col">
              <h4>Expertise</h4>
              <ul>
                <li>Architecture</li>
                <li>Interior Design</li>
                <li>Project Management</li>
                <li>Sustainable Design</li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Offices</h4>
              <p>Karachi: Merewether Road</p>
              <p>Lahore: Askari Tower</p>
              <p>Islamabad: Blue Area</p>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <p>info@asa.com.pk</p>
              <p>+92 21 35652211</p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid #222', marginTop: '100px', paddingTop: '40px', fontSize: '12px', color: '#444', display: 'flex', justifyContent: 'space-between' }}>
            <p>© 2024 Arshad Shahid Abdulla (Pvt.) Ltd. All rights reserved.</p>
            <p>Designed for Visionaries.</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
