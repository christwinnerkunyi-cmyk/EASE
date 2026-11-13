import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

  faMagnifyingGlass,
  faEnvelope,
  faBell,
  faChevronDown,
  faUser,
  faGear,
  faBars,
  faRightFromBracket
} from "@fortawesome/free-solid-svg-icons";

import "./Navbar.css";

function Navbar({ onMenuClick }) {

  const [dropDown, setDropDown] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">
        <h3>E<span style={{ color: "#A771F3" }}>A</span>S<span style={{ color: "#FF9F6D" }}>E</span></h3>
      </div>

      <button className="menu-toggle" type="button"
  onClick={onMenuClick}><FontAwesomeIcon icon={faBars} /></button>

      <div className="search-bar">

        <input type="text" placeholder="What do you want to find?" />
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </div>

      <div className="navbar-actions">

        <button type="button" aria-label="Notifications">
          <FontAwesomeIcon icon={faBell} />

          <span className="notification-dot" ></span>
        </button>

        <button type="button" aria-label="Messages">
          <FontAwesomeIcon icon={faEnvelope} />
        </button>

        <div className="admin-container">

          <div className="admin-photo" onClick={() => setDropDown(!dropDown)}>

            <img src="/download (6).jpg" alt="admin-photo" />

            <h3>Christ Winner<br /><span style={{ fontWeight: "100", fontSize: "small" }}>Admin</span></h3>

            <span className={`dropdown-arrow ${dropDown ? "open" : ""}`}><FontAwesomeIcon icon={faChevronDown}></FontAwesomeIcon></span>

          </div>

          {dropDown ? (
            <div className="dropdown-menu">
              <p>  <FontAwesomeIcon icon={faUser} /> My Profile</p>
              <p>  <FontAwesomeIcon icon={faGear} /> Account Setting</p>
              <p>  <FontAwesomeIcon icon={faRightFromBracket} /> Logout</p>
            </div>
          ) : null}


        </div>
      </div>

    </nav>
  )
}

export default Navbar;