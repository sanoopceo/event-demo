import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const PageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const SectionReveal = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacityHero = useTransform(scrollY, [0, 600], [1, 0]);

  const featured = [
    { title: "Featured Weddings", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop" },
    { title: "Corporate Events", img: "https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/ec34eba8-e850-4fb0-9a4b-1db57aac31dc.jpg" },
    { title: "Premium Catering", img: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1000&auto=format&fit=crop" },
    { title: "Event Decor", img: "https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/4ace3be6-2234-406b-b4a5-09edac8d78f3.jpg" },
    { title: "Photography & Entertainment", img: "https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/ffd7f518-38c5-46b3-ab80-759320b42459.jpg" }
  ];

  return (
    <motion.div {...PageTransition} style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ height: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <motion.div 
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '120%',
            y: yHero,
            zIndex: -1
          }}
        >
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 1 }} />
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop" 
            alt="Luxury Event" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>
        
        <motion.div className="container" style={{ zIndex: 2, y: yHero, opacity: opacityHero }}>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              color: 'var(--color-white)', 
              fontSize: 'clamp(3rem, 8vw, 6rem)', 
              maxWidth: '1000px',
              textShadow: '0 4px 20px rgba(0,0,0,0.3)',
              marginBottom: '2rem'
            }}
          >
            Crafting Unforgettable Events
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}
          >
            <Link to="/contact" className="btn btn-primary" style={{ backgroundColor: 'var(--color-gold)' }}>
              Book Consultation
            </Link>
            <Link to="/services" className="btn btn-outline" style={{ borderColor: 'var(--color-white)', color: 'var(--color-white)' }}>
              Explore Services
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', color: 'var(--color-white)' }}
        >
          <div style={{ width: '1px', height: '60px', backgroundColor: 'rgba(255,255,255,0.3)', margin: '0 auto', overflow: 'hidden' }}>
             <motion.div 
                animate={{ y: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                style={{ width: '100%', height: '50%', backgroundColor: 'var(--color-white)' }}
             />
          </div>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="section bg-ivory">
        <div className="container">
          <SectionReveal>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
              <h4 style={{ color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '1rem' }}>Our Philosophy</h4>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '2rem' }}>
                Where imagination meets meticulous execution.
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--color-muted)' }}>
                We believe that every event should be a masterpiece. From intimate gatherings to grand celebrations, our dedicated team ensures every detail reflects your vision, creating an atmosphere of pure luxury and sophistication.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {featured.map((item, index) => (
              <SectionReveal key={index}>
                <Link to={`/details/${encodeURIComponent(item.title)}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                  <motion.div 
                    className="glass-panel"
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                    style={{ 
                      borderRadius: '8px', 
                      overflow: 'hidden',
                      position: 'relative',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ height: '350px', overflow: 'hidden' }}>
                      <motion.img 
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                        src={item.img} 
                        alt={item.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{item.title}</h3>
                      <motion.div whileHover={{ x: 5 }}><ArrowRight color="var(--color-gold)" /></motion.div>
                    </div>
                  </motion.div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-white)', textAlign: 'center' }}>
        <div className="container">
          <SectionReveal>
             <h2 style={{ color: 'var(--color-white)', fontSize: '3rem', marginBottom: '1.5rem' }}>Ready to plan your dream event?</h2>
             <Link to="/contact" className="btn btn-primary" style={{ backgroundColor: 'var(--color-gold)' }}>Contact Us Today</Link>
          </SectionReveal>
        </div>
      </section>

    </motion.div>
  );
};

export default Home;
