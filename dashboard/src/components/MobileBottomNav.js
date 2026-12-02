import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AppsOutlined,
  AssessmentOutlined,
  DashboardOutlined,
  Inventory2Outlined,
  PaymentsOutlined,
  ShowChartOutlined,
  ViewListOutlined,
} from "@mui/icons-material";

const navigationItems = [
  { label: "Home", path: "/", Icon: DashboardOutlined },
  { label: "Orders", path: "/orders", Icon: AssessmentOutlined },
  { label: "Holdings", path: "/holdings", Icon: Inventory2Outlined },
  { label: "Positions", path: "/positions", Icon: ShowChartOutlined },
  { label: "Funds", path: "/funds", Icon: PaymentsOutlined },
  { label: "Apps", path: "/apps", Icon: AppsOutlined },
];

const MobileBottomNav = ({ watchlistActive, onWatchlistClick, onNavigate }) => {
  const { pathname } = useLocation();

  return (
    <footer className="mobile-bottom-nav">
      <nav aria-label="Dashboard navigation">
        <ul>
          {navigationItems.map(({ label, path, Icon }) => {
            const active = pathname === path && !watchlistActive;

            return (
              <li key={path}>
                <Link
                  to={path}
                  aria-current={active ? "page" : undefined}
                  className={active ? "mobile-bottom-nav__link active" : "mobile-bottom-nav__link"}
                  onClick={onNavigate}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              className={
                watchlistActive
                  ? "mobile-bottom-nav__link active"
                  : "mobile-bottom-nav__link"
              }
              aria-current={watchlistActive ? "page" : undefined}
              onClick={onWatchlistClick}
            >
              <ViewListOutlined aria-hidden="true" />
              <span>Watchlist</span>
            </button>
          </li>
        </ul>
      </nav>
    </footer>
  );
};

export default MobileBottomNav;
