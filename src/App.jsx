import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HomePage from './pages/HomePage';
import EbikeBPage from './pages/EbikeBPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const PageWrapper = ({ children }) => (
  <motion.div
    style={{ position: 'absolute', width: '100%', top: 0, left: 0 }}
    initial={{ opacity: 0 }}
    animate={{ 
      opacity: 1, 
      transition: { duration: 0.6 } 
    }}
    exit={{ 
      opacity: 0, 
      transition: { duration: 0.6 } 
    }}
  >
    {children}
  </motion.div>
);

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      <AnimatePresence>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <PageWrapper>
              <HomePage />
            </PageWrapper>
          } />
          <Route path="/ebike-b" element={
            <PageWrapper>
              <EbikeBPage />
            </PageWrapper>
          } />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AnimatedRoutes />
    </Router>
  );
}
