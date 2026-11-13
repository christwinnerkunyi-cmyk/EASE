
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHouse,
  faChevronDown,
  faUserGraduate,
  faChalkboardUser,
  faUsers,
  faBookOpen,
  faWallet,
  faCalendarCheck,
  faFileLines,
  faBus,
  faGear,
  faSchool,
  faBook
} from "@fortawesome/free-solid-svg-icons";

import "./sidebar.css";

function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [activeItem, setActiveItem] = useState(null);

  function handleMenuClick(menuName) {
    setOpenMenu(previousMenu =>
      previousMenu === menuName ? null : menuName
    );

    setActiveItem(menuName);
  }

  const menuItems = [
    {
      name: "Home",
      icon: faHouse,
      children: ["Admin", "Dashboard"]
    },
    {
      name: "Students",
      icon: faUserGraduate,
      children: ["Student List", "Add Student"]
    },
    {
      name: "Teachers",
      icon: faChalkboardUser,
      children: ["Teacher List", "Add Teacher"]
    },
    {
      name: "Library",
      icon: faBookOpen
    },
    {
      name: "Account",
      icon: faWallet,
      children: ["Fees", "Payments"]
    },
    {
      name: "Class",
      icon: faSchool
    },
    {
      name: "Subject",
      icon: faBook
    },
    {
      name: "Routine",
      icon: faCalendarCheck
    },
    {
      name: "Attendance",
      icon: faUsers
    },
    {
      name: "Exam",
      icon: faFileLines,
      children: ["Exam List", "Exam Results"]
    },
    {
      name: "Notice",
      icon: faFileLines
    },
    {
      name: "Transport",
      icon: faBus
    },
    {
      name: "Settings",
      icon: faGear
    }
  ];

  return (
    <aside className="sidebar">
      {/* <h4 className="sidebar-heading">MAIN MENU</h4> */}

      <ul className="sidebar-list">
        {menuItems.map((item) => (
          <li className="sidebar-item" key={item.name}>
            <button
              className={`sidebar-link ${
                activeItem === item.name ||
                (item.children && item.children.includes(activeItem))
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                if (item.children) {
                  handleMenuClick(item.name);
                } else {
                  setActiveItem(item.name);
                  setOpenMenu(null);
                }
              }}
            >
              <FontAwesomeIcon icon={item.icon} />

              <span>{item.name}</span>

              {item.children && (
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`sidebar-arrow ${
                    openMenu === item.name ? "rotated" : ""
                  }`}
                />
              )}
            </button>

            {item.children && openMenu === item.name && (
              <ul className="submenu">
                {item.children.map((child) => (
                  <li key={child}>
                    <button
                      className={`submenu-link ${
                        activeItem === child ? "active" : ""
                      }`}
                      onClick={() => setActiveItem(child)}
                    >
                      {child}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
