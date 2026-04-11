import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer container">
      <div className="footer-grid">
          <div className="footer-col brand-col">
              <div className="footer-logo">Etravel.ng</div>
              <p>Powering your journey</p>
          </div>
          
          <div className="footer-col">
              <h3>Shop</h3>
              <ul>
                  <li><Link to="/">Product</Link></li>
                  <li><a href="#">About Us</a></li>
              </ul>
          </div>
          
          <div className="footer-col">
              <h3>Support</h3>
              <ul>
                  <li><a href="#">Support</a></li>
                  <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Contact Us</a></li>
              </ul>
          </div>
          
          <div className="footer-col newsletter-col">
              <h3>Newsletter</h3>
              <p>Join the curator's list for exclusive drops.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" placeholder="Email address" required />
                  <button type="submit" className="btn btn-dark">Join</button>
              </form>
          </div>
      </div>
    </footer>
  );
}
