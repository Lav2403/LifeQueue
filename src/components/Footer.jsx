import { Activity, Code2, Globe, Share2 } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="logo">
            <span className="logo-icon">
              <Activity size={22} />
            </span>
            <span>Life<span className="green-text">Queue</span></span>
          </a>

          <p>
            Skip the waiting. Save your time.
            Experience smarter queue management with LifeQueue.
          </p>

          <div className="social-links">
            <a href="#github" aria-label="GitHub"><Code2 size={19} /></a>
            <a href="#linkedin" aria-label="LinkedIn"><Globe size={19} /></a>
            <a href="#instagram" aria-label="Instagram"><Share2 size={19} /></a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Platform</h4>
          <a href="#how-it-works">How it works</a>
          <a href="#businesses">Businesses</a>
          <a href="#benefits">Features</a>
        </div>

        <div className="footer-column">
          <h4>Account</h4>
          <a href="#login">Customer login</a>
          <a href="#get-started">Register business</a>
          <a href="#get-started">Get started</a>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <a href="#contact">Contact us</a>
          <a href="#faq">FAQs</a>
          <a href="#help">Help center</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 LifeQueue. All rights reserved.</p>
        <p>Designed to make waiting smarter.</p>
      </div>
    </footer>
  );
}

export default Footer;