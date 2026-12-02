
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AppsOutlined,
  AssessmentOutlined,
  DashboardOutlined,
  Inventory2Outlined,
  PaymentsOutlined,
  ShowChartOutlined,
} from "@mui/icons-material";

const navigationItems = [
  { label: "Dashboard", path: "/", Icon: DashboardOutlined },
  { label: "Orders", path: "/orders", Icon: AssessmentOutlined },
  { label: "Holdings", path: "/holdings", Icon: Inventory2Outlined },
  { label: "Positions", path: "/positions", Icon: ShowChartOutlined },
  { label: "Funds", path: "/funds", Icon: PaymentsOutlined },
  { label: "Apps", path: "/apps", Icon: AppsOutlined },
];

const Menu = ({ username }) => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("zerodha_token");
    document.cookie = "token=; Max-Age=0; path=/";
    window.location.href = "https://zerodha-frontd.vercel.app/login";
  };

  const menuClass = (path) => `menu${pathname === path ? " selected" : ""}`;

  return (
    <div className="menu-container">
      <img src="logo.png" alt="Zerodha logo" style={{ width: "50px" }} />
      <button
        type="button"
        className="dashboard-menu-toggle"
        aria-controls="dashboard-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close dashboard navigation" : "Open dashboard navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <div className={`menus${menuOpen ? " menus-open" : ""}`} id="dashboard-navigation">
        <ul>
          {navigationItems.map(({ label, path, Icon }) => (
            <li key={path}>
              <Link
                to={path}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === path ? "page" : undefined}
              >
                <span className={menuClass(path)}>
                  <Icon className="menu-icon" aria-hidden="true" />
                  <span>{label}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <hr />
        <div className="profile" >
          <div className="avatar">ZU</div>
          <p className="username ">{username || "USERID"}</p>
          <button type="button" className="logout-button  " onClick={handleLogout}
          style={{ fontSize: "12px", padding: "5px 5px", margin: "8px", backgroundColor: "#f41f10d2", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            Logout
          </button>
        </div>

      </div>

    </div>
  );
};

export default Menu;
