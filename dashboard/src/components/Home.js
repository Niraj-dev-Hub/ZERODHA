import React, { useEffect, useState } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import MobileBottomNav from "./MobileBottomNav";
import TopBar from "./TopBar";

const Home = () => {
  const [username, setUsername] = useState("");
  const [mobileWatchlist, setMobileWatchlist] = useState(false);

  useEffect(() => {
    const verifyUser = async () => {
      const urlToken = new URLSearchParams(window.location.search).get("token");

      if (urlToken) {
        localStorage.setItem("zerodha_token", urlToken);
        window.history.replaceState({}, "", window.location.pathname);
      }

      const token = localStorage.getItem("zerodha_token");

      if (!token) {
        window.location.href = "https://zerodha-frontd.vercel.app/login";
        return;
      }

      try {
        const { data } = await axios.post(
          "https://zerodha-backend-ucqv.onrender.com/verify",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (data.status) {
          setUsername(data.user);
        } else {
          localStorage.removeItem("zerodha_token");
          document.cookie = "token=; Max-Age=0; path=/";
          window.location.href = "https://zerodha-frontd.vercel.app/login";
        }
      } catch (error) {
        console.error("Dashboard authentication failed:", error);
        localStorage.removeItem("zerodha_token");
        document.cookie = "token=; Max-Age=0; path=/";
        window.location.href = "https://zerodha-frontd.vercel.app/login";
      }
    };

    verifyUser();
  }, []);

  return (
    <>
      <TopBar username={username} />
      <Dashboard
        mobileWatchlist={mobileWatchlist}
        onShowDashboard={() => setMobileWatchlist(false)}
      />
      <MobileBottomNav
        watchlistActive={mobileWatchlist}
        onWatchlistClick={() => setMobileWatchlist(true)}
        onNavigate={() => setMobileWatchlist(false)}
      />
    </>
  );
};

export default Home;
