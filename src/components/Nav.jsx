import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "../style/Nav.scss";
import { TbBrandBooking } from "react-icons/tb";
import { FaBed } from "react-icons/fa";

const Nav = ({ isMobile }) => {
  const [screen, setScreen] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    let timeout;
    const handleScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setScreen(window.scrollY);
      }, 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
    setActiveIcon(activeIcon === "bed" ? null : "bed");
  };

  const handleBookingClick = () => {
    setActiveIcon("booking");
  };

  return (
    <nav className={`navbar ${screen > 100 ? "shrink" : ""}`}>
      <div className="logo">
        <NavLink to="/home">
          <img
            src="src/assets/ChatGPT Image Aug 24, 2025, 04_40_08 PM.png"
            alt="SANDRA Logo"
          />
        </NavLink>
      </div>

      <ul className="nav-links">
        <li className="dropdown">
          {isMobile ? (
            <>
              <button
                className={`icon-btn `}
                onClick={toggleDropdown}
                aria-label="Apartments"
              >
                <FaBed />
              </button>
              {showDropdown && (
                <ul className="dropdown-menu open">
                  <li>
                    <NavLink to="/apartman1">Apartment #1</NavLink>
                  </li>
                  <li>
                    <NavLink to="/apartman2">Apartment #2</NavLink>
                  </li>
                  <li>
                    <NavLink to="/apartman3">Apartment #3</NavLink>
                  </li>
                  <li>
                    <NavLink to="/apartman4">Apartment #4</NavLink>
                  </li>
                </ul>
              )}
            </>
          ) : (
            <>
              <span>Apartments</span>
              <ul className="dropdown-menu">
                <li>
                  <NavLink to="/apartman1">Apartment #1</NavLink>
                </li>
                <li>
                  <NavLink to="/apartman2">Apartment #2</NavLink>
                </li>
                <li>
                  <NavLink to="/apartman3">Apartment #3</NavLink>
                </li>
                <li>
                  <NavLink to="/apartman4">Apartment #4</NavLink>
                </li>
              </ul>
            </>
          )}
        </li>

        <li>
          {isMobile ? (
            <a
              href="https://www.booking.com/hotel/hr/sandra-vir.hr.html"
              target="_blank"
              rel="noopener noreferrer"
              className={`icon-btn ${activeIcon === "booking" ? "active" : ""}`}
              onClick={handleBookingClick}
              aria-label="Book now"
            >
              <TbBrandBooking />
            </a>
          ) : (
            <a
              href="https://www.booking.com/hotel/hr/sandra-vir.hr.html"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-btn"
            >
              Book Now <TbBrandBooking className="nav-icon" />
            </a>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
