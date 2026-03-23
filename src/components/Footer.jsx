import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-watermark">SRISHTI</div>

      <div className="footer-inner">
        {/* About Content */}
        <div className="footer-about">
          <div className="footer-logo-row">
            <div className="footer-logo-brackets">
              <span className="bracket left-bracket" />
              <span className="bracket right-bracket" />
            </div>
          </div>

          <p className="footer-description">
            The Student Technical Council is the apex body of technical activity at IIT Roorkee —
            fostering innovation, engineering excellence, and a vibrant tech culture across campus.
          </p>

          <div className="footer-address-block">
            <p className="footer-address-label">ADDRESS</p>
            <p className="footer-address-text">
              IIT Roorkee Campus<br />
              Roorkee, Uttarakhand 247667, India
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="footer-links-block">
          <div className="footer-links-col">
            <h4 className="footer-col-title">EXPLORE</h4>
            <div className="footer-col-links">
              <a href="/">Home</a>
              <a href="#">Product</a>
              <a href="#">About Us</a>
              <a href="/faqs">FAQs</a>
              <a href="#">Contact Us</a>
            </div>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title">CONTACTS</h4>
            <div className="footer-col-links">
              <a href="mailto:stc@iitr.ac.in">stc@iitr.ac.in</a>
            </div>

            <div className="footer-socials">
              {/* Facebook */}
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="4" fill="#5300BF" />
                  <path
                    d="M18.5 6H15.5C13.567 6 12 7.567 12 9.5V12H9V16H12V26H16V16H19L20 12H16V9.5C16 9.224 16.224 9 16.5 9H20V6H18.5Z"
                    fill="#DADADA"
                  />
                </svg>
              </a>

              {/* Twitter */}
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="4" fill="#DADADA" />
                  <path
                    d="M6 8L14 18L6 27H8L15 19.5L21 27H27L18.5 16.5L26 8H24L17.5 15L12 8H6Z"
                    fill="#1a1a1a"
                  />
                </svg>
              </a>

              {/* Instagram */}
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="4" fill="#DADADA" />
                  <rect x="7" y="7" width="18" height="18" rx="5" stroke="#1a1a1a" strokeWidth="2" fill="none" />
                  <circle cx="16" cy="16" r="4" stroke="#1a1a1a" strokeWidth="2" fill="none" />
                  <circle cx="22" cy="10" r="1.5" fill="#1a1a1a" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="#" className="social-icon" aria-label="LinkedIn">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="4" fill="#DADADA" />
                  <rect x="7" y="13" width="4" height="12" fill="#1a1a1a" />
                  <circle cx="9" cy="9" r="2" fill="#1a1a1a" />
                  <path d="M15 13H19V15C19.667 13.667 21.2 11 24 11V15C21.2 15 19 17 19 25H15V13Z" fill="#1a1a1a" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
