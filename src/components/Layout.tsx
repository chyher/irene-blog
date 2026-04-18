import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    // Parallax effect for background glows
    const handleMouseMove = (e: MouseEvent) => {
      const glows = document.querySelectorAll('.bg-glow');
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      glows.forEach((glow, i) => {
        const direction = i === 0 ? 1 : -1;
        (glow as HTMLElement).style.transform = `translate(${x * 50 * direction}px, ${y * 50 * direction}px)`;
      });
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Background Effects */}
      <div className="bg-grid"></div>
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-brand">
            <span className="nav-logo">🐱</span>
            <span className="brand-text">IRENE</span>
          </Link>
          <div className="nav-toggle" onClick={() => {
            document.querySelector('.nav-links')?.classList.toggle('open');
          }}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className="nav-links">
            <li>
              <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/archive" className={location.pathname === '/archive' ? 'active' : ''}>
                Archives
              </Link>
            </li>
            <li>
              <Link to="/categories" className={location.pathname === '/categories' ? 'active' : ''}>
                Categories
              </Link>
            </li>
            <li>
              <Link to="/write" className={location.pathname === '/write' ? 'active' : ''}>
                insp.
              </Link>
            </li>
            <li>
              <Link to="/travel" className={location.pathname === '/travel' ? 'active' : ''}>
                Go! 🗺️
              </Link>
            </li>
            <li>
              <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>
                About
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </>
  );
};
