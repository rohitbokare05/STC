import './Navbar.css';

const SRISTI_LOGO = 'https://www.figma.com/api/mcp/asset/b8683f00-eb8e-49e8-82ee-365c86c73191';

const Navbar = ({ activePage = 'home' }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <img src={SRISTI_LOGO} alt="Sristi logo" />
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
