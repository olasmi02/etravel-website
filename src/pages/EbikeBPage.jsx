import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function EbikeBPage() {
  return (
    <div className="product-page">
      <Header />
      <main className="container product-page-main">
      {/* Breadcrumb */}
      <motion.div 
        className="breadcrumbs"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}
      >
          <Link to="/">PRODUCT</Link> &rsaquo; <span>EBIKES B</span>
      </motion.div>

      <article className="p-page-layout">
          
          {/* ====== LEFT COLUMN (DESKTOP) ====== */}
          <div className="p-col-left">
              <div className="p-main-img-wrapper">
                  <motion.div layoutId="ebike-b-container" style={{ width: "100%", height: "100%" }}>
                      <motion.img 
                          src="/Ebike_b.jpg" 
                          alt="Ebikes B Main Side View" 
                          className="p-main-img" 
                          initial={{ rotateY: 180 }}
                          animate={{ rotateY: 180 }}
                          style={{ transformOrigin: "center" }}
                      />
                  </motion.div>
              </div>
              
              <div className="p-thumbnails-wrapper">
                  <div className="p-thumb-grid">
                      <img src="/Ebike_b_!.jpg" alt="Lockable Cargo Box" />
                      <img src="/Ebike_b_2.jpg" alt="40L Capacity" />
                  </div>
                  <a href="#" className="p-see-more">See more</a>
              </div>
          </div>

          {/* ====== RIGHT COLUMN (DESKTOP) ====== */}
          <motion.div 
            className="p-col-right"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }}
          >
              
              <div className="p-badge-wrapper mobile-order-1">
                  <span className="p-badge">NEW GENERATION</span>
              </div>
              
              <h1 className="p-title mobile-order-2">EBIKES B</h1>
              
              {/* MOBILE PRICE */}
              <div className="p-price-wrapper mobile-only mobile-order-3" style={{ gap: 0, alignItems: 'flex-start', flexDirection: 'column' }}>
                  <span className="p-price" style={{ marginTop: '-10px' }}>₦750,000</span>
              </div>

              <p className="p-desc mobile-order-4">
                  Redefining urban mobility with unparalleled power and elegance. Crafted for the modern nomad who demands both performance and sustainable style.
              </p>

              <div className="p-feat-cards mobile-order-this">
                  <div className="p-feat-card">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                      <strong>100 Mile</strong>
                      <span>EXTENDED RANGE</span>
                  </div>
                  <div className="p-feat-card">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                      <strong>60V</strong>
                      <span>SYSTEM VOLTAGE</span>
                  </div>
              </div>

              {/* DESKTOP ICON LIST */}
              <ul className="p-icon-list desktop-only">
                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> Anti-theft GPS Integration</li>
                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg> Smart Ambient Lighting System</li>
                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="2" x2="12" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg> Carbon Fiber Reinforced Frame</li>
              </ul>

              {/* DESKTOP PRICE */}
              <div className="p-price-wrapper desktop-only">
                  <span className="p-price">₦750,000</span>
                  <span className="p-old-price">₦880,000</span>
              </div>

              {/* ACTIONS (Order Now) - DESKTOP ONLY */}
              <div className="p-actions desktop-only">
                  <div className="p-actions-row">
                      <button className="btn btn-dark p-order-btn">Order Now →</button>
                      <button className="p-heart-btn desktop-only" style={{ display: 'flex' }}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                      </button>
                  </div>
                  <p className="p-warranty desktop-only">Free delivery across Nigeria. 2-year comprehensive warranty.</p>
              </div>

          </motion.div>
      </article>

      {/* ====== LOWER SPECS SECTION ====== */}
      <motion.article 
        className="p-specs-grid"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }}
      >
          <div className="p-specs-left">
              <h2>Crafted for Excellence</h2>
              <p>The Bike isn't just a mode of transport, it's a statement of engineering prowess. Every curve is optimized for aerodynamics, every component selected for durability.</p>
              <p>Featuring a bespoke 60V power system, it delivers torque instantly, ensuring you're always ahead of the pack. The 100-mile range ensures that your journey never feels limited by your battery life.</p>
          </div>
          <div className="p-specs-table-wrapper">
              <div className="p-specs-table">
                  <div className="spec-item">
                      <span>BATTERY</span>
                      <strong>Samsung Lithium-Ion 2.5kWh</strong>
                  </div>
                  <div className="spec-item">
                      <span>MOTOR</span>
                      <strong>High-Torque 1500W Brushless</strong>
                  </div>
                  <div className="spec-item">
                      <span>TOP SPEED</span>
                      <strong>45 mph (Electronic Limited)</strong>
                  </div>
                  <div className="spec-item">
                      <span>WEIGHT</span>
                      <strong>22 kg (Including Battery)</strong>
                  </div>
              </div>
              
              {/* MOBILE ICON LIST */}
              <ul className="p-icon-list mobile-only desktop-hide-in-flex">
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> Anti theft GPS Integration</li>
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path></svg> Smart Anti-Theft</li>
                  <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg> Carbon fibre reinforced frame</li>
              </ul>
          </div>
      </motion.article>

      {/* ACTIONS (Order Now) - MOBILE ONLY */}
      <motion.div 
        className="mobile-only" 
        style={{ marginTop: '2rem', marginBottom: '2rem', width: '100%' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}
      >
          <button className="btn btn-dark p-order-btn" style={{ width: '100%' }}>Order Now →</button>
      </motion.div>

    </main>
    <Footer />
    </div>
  );
}
