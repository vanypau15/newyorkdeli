import React, { useState } from 'react';
import Logo from '../assets/nylogo.png';
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="leftSide">
        <Link to="/">
          <img src={Logo} alt="New York Pizza Logo" />
        </Link>
      </div>

      <button
        className={`hamburger ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={open ? "rightSide open" : "rightSide"}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/menu" onClick={() => setOpen(false)}>Menu</Link>
        <Link to="/catering" onClick={() => setOpen(false)}>Catering</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;