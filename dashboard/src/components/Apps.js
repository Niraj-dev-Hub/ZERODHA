import React from "react";
import { Link } from "react-router-dom";

const dashboardTools = [
  {
    title: "Overview",
    description: "Review your account summary and portfolio performance.",
    to: "/",
  },
  {
    title: "Orders",
    description: "Review the orders placed in your account.",
    to: "/orders",
  },
  {
    title: "Holdings",
    description: "See your investments and current portfolio value.",
    to: "/holdings",
  },
  {
    title: "Positions",
    description: "Check your open positions and profit or loss.",
    to: "/positions",
  },
  {
    title: "Funds",
    description: "Review your account balances and fund actions.",
    to: "/funds",
  },
];

const Apps = () => (
  <section className="apps-page">
    <h3 className="title">Dashboard tools</h3>
    <p className="apps-page__intro">
      Quick links to the tools available in this dashboard.
    </p>
    <div className="apps-grid">
      {dashboardTools.map((tool) => (
        <Link className="app-card" to={tool.to} key={tool.title}>
          <span className="app-card__icon" aria-hidden="true">
            {tool.title.charAt(0)}
          </span>
          <span className="app-card__body">
            <strong>{tool.title}</strong>
            <span>{tool.description}</span>
          </span>
          <span className="app-card__arrow" aria-hidden="true">
            →
          </span>
        </Link>
      ))}
    </div>
  </section>
);

export default Apps;
