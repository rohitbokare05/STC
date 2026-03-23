import './Navbar.css';

const Navbar = ({ activePage = 'home' }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <svg width="120" height="38" viewBox="0 0 120 38" fill="none">
            <text x="0" y="30" fontFamily="TXC Pearl, sans-serif" fontSize="28" fill="#FEFEFE" fontWeight="400">
              SRISTI
            </text>
          </svg>
        </div>

        <div className="navbar-links">
          <a href="/" className={activePage === 'home' ? 'active' : ''}>Home</a>
          <a href="/problem-statement" className={activePage === 'problems' ? 'active' : ''}>
            Problem statement
          </a>
          <a href="/leaderboard" className={activePage === 'leaderboard' ? 'active' : ''}>
            Leaderboard
          </a>
          <a href="/faqs" className={activePage === 'faqs' ? 'active' : ''}>faqs</a>
          <a href="#" className={activePage === 'more' ? 'active' : ''}>more</a>
        </div>

        <button className="navbar-cta">join tech gc</button>
      </div>
    </nav>
  );
};

export default Navbar;
