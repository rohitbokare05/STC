import './Footer.css';

const FOOTER_MARK_ICON = '/images/footer-logo-group.svg';
const SOCIAL_FACEBOOK = '/images/footer-facebook.svg';
const SOCIAL_TWITTER = '/images/footer-twitter.svg';
const SOCIAL_INSTAGRAM = '/images/footer-instagram.svg';
const SOCIAL_LINKEDIN = '/images/footer-linkedin.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-watermark">SRISHTI</div>

      <div className="footer-inner">
        {/* About Content */}
        <div className="footer-about">
          <div className="footer-logo-row">
            <img src={FOOTER_MARK_ICON} alt="" className="footer-mark-icon" />
          </div>

          <p className="footer-description">
            The Student Technical Council is the apex body of technical activity at IIT Roorkee —
            fostering innovation, engineering excellence, and a vibrant tech culture across campus.
          </p>

          <div className="footer-address-block">
            <p className="footer-address-label">ADDRESS</p>
            <p className="footer-address-text">
              IIT Roorkee Campus Roorkee, Uttarakhand<br />
              247667, India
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
              <a href="#" className="social-icon" aria-label="Facebook">
                <img src={SOCIAL_FACEBOOK} alt="" />
              </a>

              <a href="#" className="social-icon" aria-label="Twitter">
                <img src={SOCIAL_TWITTER} alt="" />
              </a>

              <a href="#" className="social-icon" aria-label="Instagram">
                <img src={SOCIAL_INSTAGRAM} alt="" />
              </a>

              <a href="#" className="social-icon" aria-label="LinkedIn">
                <img src={SOCIAL_LINKEDIN} alt="" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
