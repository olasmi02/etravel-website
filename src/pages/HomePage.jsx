import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function HomePage() {
  const navigate = useNavigate();
  const [isFlipping, setIsFlipping] = useState(false);

  const handleQuickOrder = (e) => {
    e.preventDefault();
    setIsFlipping(true);
    setTimeout(() => {
      navigate('/ebike-b');
    }, 600);
  };

  return (
    <>
      <Header />
      <main>
      {/* Hero Section */}
      <section className="hero container">
        <div className="hero-top">
            <div className="hero-left">
                <span className="hero-eyebrow">CURATED COLLECTION 2026</span>
                <h1 className="hero-title">Innovative solutions for<br />Modern living</h1>
            </div>
            <div className="hero-right">
                <p className="hero-desc">Discover a wide range of quality products designed to simplify everyday life, improve efficiency and support modern lifestyles.</p>
            </div>
        </div>
      </section>

      {/* Marquee / Ticker */}
      <div className="marquee-container container">
        <div className="marquee-content">
            <div className="marquee-track">
                <span className="marquee-item"><span>&bull;</span> NEW ARRIVALS: EBIKES B <span>&bull;</span> LIMITED EDITION: MIDNIGHT CHRONOGRAPH <span>&bull;</span> EBIKES B <span>&bull;</span> NEW ARRIVALS </span>
                <span className="marquee-item" aria-hidden="true"><span>&bull;</span> NEW ARRIVALS: EBIKES B <span>&bull;</span> LIMITED EDITION: MIDNIGHT CHRONOGRAPH <span>&bull;</span> EBIKES B <span>&bull;</span> NEW ARRIVALS </span>
            </div>
        </div>
      </div>

      {/* Products List */}
      <section className="products container">
        <article className="product-card">
            <div className="product-bg" style={{ backgroundImage: "url('/Ebike_a.jpg')" }}></div>
            
            <div className="product-content">
                <div className="product-badge">PREMIUM SERIES</div>
                <div className="product-bottom-row">
                    <div className="product-info">
                        <h2>Ebikes A</h2>
                        <p>Longrange battery</p>
                    </div>
                    <a href="#" className="btn btn-frosted">Quick Order ↗</a>
                </div>
            </div>
        </article>

        <article className="product-card">
            <motion.div layoutId="ebike-b-container" className="product-bg" style={{ overflow: "hidden" }}>
                <motion.img 
                    src="/Ebike_b.jpg"
                    style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "center" }}
                    animate={isFlipping ? { rotateY: 180, scale: 1.05 } : { rotateY: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            </motion.div>
            
            <div className="product-content">
                <div className="product-badge">PREMIUM SERIES</div>
                <div className="product-bottom-row">
                    <div className="product-info">
                        <h2>Ebikes B</h2>
                        <p>Longrange battery</p>
                    </div>
                    <button onClick={handleQuickOrder} className="btn btn-frosted">Quick Order ↗</button>
                </div>
            </div>
        </article>
      </section>
    </main>
    <Footer />
    </>
  );
}
