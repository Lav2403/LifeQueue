import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <span className="logo-icon">
          <Activity size={23} />
        </span>
        <span>Life<span className="green-text">Queue</span></span>
      </a>

      <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
        <a href="#businesses" onClick={() => setMenuOpen(false)}>Businesses</a>
        <a href="#benefits" onClick={() => setMenuOpen(false)}>Benefits</a>

        <div className="mobile-actions">
          <a href="#login" className="login-link">Log in</a>
          <a href="#get-started" className="btn btn-primary">Get Started</a>
        </div>
      </div>

      <div className="nav-actions">
        <a href="#login" className="login-link">Log in</a>
        <a href="#get-started" className="btn btn-primary">Get Started</a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </nav>
  );
}

export default Navbar;