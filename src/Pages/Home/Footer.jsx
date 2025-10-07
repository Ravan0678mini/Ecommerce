import React, { useState, useRef, useEffect } from "react";
import FooterLogo from "../../assets/Footer.svg";
import Global from "../../assets/Global.png";
import Arrow from "../../assets/Arrow.png";

import "./Footer.css";

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("ENGLISH");
  const languages = ["ENGLISH", "FRANÇAIS"];
  const dropdownRef = useRef(null);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="language-selector" ref={dropdownRef}>
          <button
            className="language-btn"
            aria-label="Change Language"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="language_logo"
              style={{ width: "30px", height: "auto", fill: "white" }}
              viewBox="0 0 50 50"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M25.5 5C36.823 5 46 14.177 46 25.5S36.823 46 25.5 46 5 36.823 5 25.5 14.177 5 25.5 5zm-7.949 31.415c1.637 4.162 4.164 7 6.973 7.54V37.31a33.94 33.94 0 01-6.973-.895zm15.898 0l-.038.01a33.96 33.96 0 01-6.933.885l-.001 6.644c2.808-.54 5.336-3.377 6.972-7.54zM8.029 31.74a18.597 18.597 0 0011.23 11.232c-1.67-1.785-3.05-4.27-4.02-7.211-2.942-.97-5.426-2.351-7.21-4.02zm34.943 0l-.167.154c-1.772 1.6-4.193 2.926-7.044 3.867-.97 2.941-2.35 5.426-4.02 7.21a18.597 18.597 0 0011.23-11.23zm-18.448-5.263h-8.88c.078 2.787.49 5.403 1.157 7.721 2.32.668 4.936 1.08 7.723 1.159v-8.88zm10.833 0h-8.88v8.88c2.787-.079 5.403-.491 7.721-1.158.668-2.32 1.08-4.935 1.159-7.722zm-28.31 0c.539 2.808 3.376 5.336 7.537 6.972a33.966 33.966 0 01-.894-6.972H7.046zm36.907 0H37.31a33.94 33.94 0 01-.895 6.972c4.162-1.636 6.999-4.164 7.539-6.972zm-29.37-8.926l-.069.028c-4.124 1.637-6.933 4.152-7.47 6.945h6.645a33.94 33.94 0 01.895-6.973zm21.832 0l.059.254c.482 2.094.772 4.356.835 6.718l6.644.001c-.54-2.809-3.377-5.336-7.538-6.973zm-19.614-.75c-.668 2.32-1.08 4.936-1.159 7.723l8.88-.001v-8.88c-2.786.079-5.402.491-7.721 1.158zm9.675-1.158v8.88h8.88c-.079-2.786-.491-5.402-1.158-7.721-2.32-.668-4.935-1.08-7.722-1.159zM19.26 8.028l-.203.074A18.6 18.6 0 008.028 19.259c1.785-1.67 4.27-3.05 7.21-4.02.972-2.941 2.352-5.426 4.022-7.21zm12.48 0l.154.167c1.6 1.772 2.926 4.193 3.867 7.044 2.942.97 5.426 2.351 7.21 4.02a18.597 18.597 0 00-11.23-11.23zm-5.263 5.662a33.94 33.94 0 016.972.895c-1.637-4.162-4.164-7-6.972-7.539v6.644zm-8.926.894a33.967 33.967 0 016.973-.894V7.046c-2.809.54-5.336 3.377-6.973 7.538z"
                fill-rule="nonzero"
              ></path>
            </svg>
            <span className="Language_text">{selectedLanguage}</span>

            <svg
              className={`fill-current inline-block h-6 w-6 rounded-full object-cover arrow-icon ${
                isOpen ? "rotate" : ""
              }`}
              style={{ width: "30px", height: "auto", fill: "white" }}
              viewBox="0 0 50 50"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M25.5 5C36.823 5 46 14.177 46 25.5S36.823 46 25.5 46 5 36.823 5 25.5 14.177 5 25.5 5zm-7.949 31.415c1.637 4.162 4.164 7 6.973 7.54V37.31a33.94 33.94 0 01-6.973-.895zm15.898 0l-.038.01a33.96 33.96 0 01-6.933.885l-.001 6.644c2.808-.54 5.336-3.377 6.972-7.54zM8.029 31.74a18.597 18.597 0 0011.23 11.232c-1.67-1.785-3.05-4.27-4.02-7.211-2.942-.97-5.426-2.351-7.21-4.02zm34.943 0l-.167.154c-1.772 1.6-4.193 2.926-7.044 3.867-.97 2.941-2.35 5.426-4.02 7.21a18.597 18.597 0 0011.23-11.23zm-18.448-5.263h-8.88c.078 2.787.49 5.403 1.157 7.721 2.32.668 4.936 1.08 7.723 1.159v-8.88zm10.833 0h-8.88v8.88c2.787-.079 5.403-.491 7.721-1.158.668-2.32 1.08-4.935 1.159-7.722zm-28.31 0c.539 2.808 3.376 5.336 7.537 6.972a33.966 33.966 0 01-.894-6.972H7.046zm36.907 0H37.31a33.94 33.94 0 01-.895 6.972c4.162-1.636 6.999-4.164 7.539-6.972zm-29.37-8.926l-.069.028c-4.124 1.637-6.933 4.152-7.47 6.945h6.645a33.94 33.94 0 01.895-6.973zm21.832 0l.059.254c.482 2.094.772 4.356.835 6.718l6.644.001c-.54-2.809-3.377-5.336-7.538-6.973zm-19.614-.75c-.668 2.32-1.08 4.936-1.159 7.723l8.88-.001v-8.88c-2.786.079-5.402.491-7.721 1.158zm9.675-1.158v8.88h8.88c-.079-2.786-.491-5.402-1.158-7.721-2.32-.668-4.935-1.08-7.722-1.159zM19.26 8.028l-.203.074A18.6 18.6 0 008.028 19.259c1.785-1.67 4.27-3.05 7.21-4.02.972-2.941 2.352-5.426 4.022-7.21zm12.48 0l.154.167c1.6 1.772 2.926 4.193 3.867 7.044 2.942.97 5.426 2.351 7.21 4.02a18.597 18.597 0 00-11.23-11.23zm-5.263 5.662a33.94 33.94 0 016.972.895c-1.637-4.162-4.164-7-6.972-7.539v6.644zm-8.926.894a33.967 33.967 0 016.973-.894V7.046c-2.809.54-5.336 3.377-6.973 7.538z"
                fill-rule="nonzero"
              ></path>
            </svg>
          </button>

          <ul className={`language-dropdown ${isOpen ? "open" : ""}`}>
            {languages.map((lang) => (
              <li
                key={lang}
                onClick={() => handleLanguageSelect(lang)}
                className={lang === selectedLanguage ? "active" : ""}
              >
                {lang}
              </li>
            ))}
          </ul>
        </div>

        <div className="logo-section">
          <img src={FooterLogo} alt="Changi Airport Group Logo" height="42" />
        </div>

        <div className="footer-right">
          <nav className="footer-links" aria-label="Footer Navigation">
            <a href="#" className="footer-link">
              Privacy Policy
            </a>
            <span className="separator">|</span>
            <a href="#" className="footer-link">
              Terms & Conditions
            </a>
          </nav>
          <p className="copyright">
            © 2025 Changi Airport Group. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
