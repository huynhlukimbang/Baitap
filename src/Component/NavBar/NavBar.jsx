import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";
function NavBar() {
  return (
    <div className="navbar">
      <div className="nav-conduit">
        <Link to="/" className="link">
          Conduit
        </Link>
      </div>
      <div className="nav-links">
        <Link to="/" className="link">
          Home
        </Link>
        <Link to="/SignIn" className="link">
          Sign In
        </Link>
        <Link to="/SignUp" className="link">
          Sign Up
        </Link>
      </div>
    </div>
  );
}

export default NavBar;
