import React from "react";
import './Header.css'
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar">
      <div className="logo">Game Harina </div>

      <ul className="nav-links">
       <Link to='/'> <li>Home</li></Link>
       <Link to='/About'> <li>About</li></Link>
       <Link to='/Contact'> <li>Contact</li></Link>
       <Link to='/Price'> <li>Price</li></Link>
      </ul>

    
    </nav>
  );
};

export default Header;