import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = ({ mobileWatchlist, onShowDashboard }) => {
  return (
    <div className={`dashboard-container${mobileWatchlist ? " mobile-watchlist-active" : ""}`}>
      
    <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>

      {mobileWatchlist && (
        <div className="mobile-watchlist-page">
          <div className="mobile-watchlist-page__heading">
            <h2>Watchlist</h2>
            <button type="button" onClick={onShowDashboard}>
              Back to dashboard
            </button>
          </div>
          <GeneralContextProvider>
            <WatchList />
          </GeneralContextProvider>
        </div>
      )}
      
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
