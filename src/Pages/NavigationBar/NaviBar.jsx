import React from "react";
import "./NaviBar.css";
import Logo from "../../assets/Logo.svg";
import searchIcon from "../../assets/searchIcon.png";
import Cart from "./Cart";
import { Link } from "react-router-dom";

function NaviBar() {
  return (
    <div className="Nav_Bar">
      {/* Logo */}
      <Link to="/">
        <div className="Nav_logo">
          <img src={Logo} alt="Logo" width="100%" height="42px" />
        </div>
      </Link>
      {/* Search Bar */}
      <div className="search-wrapper">
        <div className="search-input-container">
          <div className="search-icon">
            <img src={searchIcon} alt="Search" width="22" height="22" />
          </div>
          <input
            type="text"
            placeholder="Search for products and brands"
            className="search-input"
          />
        </div>
      </div>
      <Cart />
    </div>
  );
}

export default NaviBar;
