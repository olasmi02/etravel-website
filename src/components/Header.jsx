import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="navbar">
      <div className="nav-container">
          <Link to="/" className="logo">Etravel.ng</Link>
          
          <nav className="nav-links desktop-only">
              <Link to="/" className="active">Products</Link>
              <a href="#">About Us</a>
              <a href="#">Contact Us</a>
          </nav>
          
          <div className="nav-actions desktop-only">
              <button className="icon-btn" aria-label="Search">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </button>
              <button className="icon-btn" aria-label="Support">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              </button>
              <a href="#" className="btn btn-primary">Order</a>
          </div>

          <div className="nav-actions mobile-only">
              <button className="icon-btn" aria-label="Search">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </button>
              <button className="icon-btn hamburger" aria-label="Menu">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>
          </div>
      </div>
    </header>
  );
}
