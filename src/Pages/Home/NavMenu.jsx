import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./NavMenu.css";

// Import category icons
import Electronics from "../../assets/Electronics.png";
import Beauty from "../../assets/Beauty.png";
import TvAppliances from "../../assets/TvAppliances.png";
import MobileTablets from "../../assets/MobileTablets.png";
import HomeKitchen from "../../assets/HomeKitchen.png";
import Fashion from "../../assets/Fashion.png";
import Grocery from "../../assets/Grocery.png";

function NavMenu() {
  const location = useLocation();

  // List of categories with name, display label, and icon
  const categories = [
    { name: "electronics", label: "Electronics", icon: Electronics },
    { name: "beauty", label: "Beauty", icon: Beauty },
    {
      name: "tv-appliances",
      label: (
        <>
          Tv &<br />
          Appliances
        </>
      ),
      icon: TvAppliances,
    },
    {
      name: "mobile-tablets",
      label: (
        <>
          Mobile &<br />
          Tablets
        </>
      ),
      icon: MobileTablets,
    },
    {
      name: "home-kitchen",
      label: (
        <>
          Home &<br />
          Kitchen
        </>
      ),
      icon: HomeKitchen,
    },
    { name: "fashion", label: "Fashion", icon: Fashion },
    { name: "grocery", label: "Grocery", icon: Grocery },
  ];

  return (
    <div className="Nav_Menu_Container">
      {categories.map((item) => {
        // Check if the current route matches the category path
        const isActive = location.pathname === `/${item.name}`;

        return (
          <Link
            key={item.name} // Unique key for each category
            to={`/${item.name}`} // Navigation path
            className={`menu-item ${isActive ? "active" : ""}`}
          >
            <img
              src={item.icon}
              alt={typeof item.label === "string" ? item.label : "Category"}
              className="menu-icon"
            />
            <span className="menu-label">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default NavMenu;
