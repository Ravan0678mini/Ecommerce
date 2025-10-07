import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../NavigationBar/CartContext";
import "./Cart.css";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import IconButton from "@mui/material/IconButton";
import MiniCartPopup from "./MiniCartPopup";

const Cart = () => {
  const { cartCount } = useContext(CartContext);
  const [animate, setAnimate] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (cartCount > 0) {
      setAnimate(true);
      setShowDropdown(true);

      const timer1 = setTimeout(() => setAnimate(false), 800);
      const timer2 = setTimeout(() => setShowDropdown(false), 3000); // auto close in 3s

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [cartCount]);
  return (
    <div className="search-container">
      <div
        className="cart-container"
        onMouseEnter={() => setShowDropdown(true)}
        onMouseLeave={() => setShowDropdown(false)}
      >
        <Link to="/cart" className="cart-link">
          <IconButton
            aria-label="cart_icon"
            sx={{ width: 32, height: 32 }}
            disableRipple
          >
            <LocalMallIcon
              className={`cart-button ${
                cartCount > 0 && animate ? "animate" : ""
              }`}
              sx={{
                fontSize: 32,
                color: cartCount > 0 ? "#ad3855ff" : "#484747ff",
              }}
            />
          </IconButton>

          {/* Badge */}
          <div
            className={`cart-badge ${cartCount > 0 ? "active" : ""} ${
              cartCount > 0 && animate ? "animate" : ""
            }`}
          >
            <span>{cartCount}</span>
          </div>
        </Link>

        {/* Dropdown */}
        {showDropdown && (
          <MiniCartPopup
            isOpen={showDropdown}
            onClose={() => setShowDropdown(false)}
          />
        )}
      </div>

      {/* Menu button */}
      <div className="menu-button">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </div>
    </div>
  );
};

export default Cart;
