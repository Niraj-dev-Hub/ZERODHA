import React, { useEffect, useState } from "react";
import axios from "axios";

const Funds = () => {
  const [holdings, setHoldings] = useState([]);
  const [positions, setPositions] = useState([]);
  const [fundAction, setFundAction] = useState("");
  const [amount, setAmount] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    const fetchAccountData = async () => {
      try {
        const [holdingsRes, positionsRes] = await Promise.all([
          axios.get("https://zerodha-backend-ucqv.onrender.com/allHoldings"),
          axios.get("https://zerodha-backend-ucqv.onrender.com/allPositions"),
        ]);

        setHoldings(holdingsRes.data || []);
        setPositions(positionsRes.data || []);
      } catch (error) {
        console.error("Account funds fetch failed:", error);
      }
    };

    fetchAccountData();
  }, []);

  const totalInvestment = holdings.reduce(
    (total, stock) => total + Number(stock.avg || 0) * Number(stock.qty || 0),
    0
  );
  const totalValue = holdings.reduce(
    (total, stock) => total + Number(stock.price || 0) * Number(stock.qty || 0),
    0
  );
  const pnl = totalValue - totalInvestment;
  const totalExposure = positions.reduce(
    (total, stock) => total + Number(stock.price || 0) * Number(stock.qty || 0),
    0
  );

  const closeFundDialog = () => {
    setFundAction("");
    setAmount("");
    setActionMessage("");
  };

  const handleFundSubmit = (event) => {
    event.preventDefault();
    if (!amount || Number(amount) <= 0) {
      setActionMessage("Enter an amount greater than zero.");
      return;
    }

    setActionMessage(
      `Demo only: ₹${Number(amount).toFixed(2)} was not ${
        fundAction === "Add" ? "added" : "withdrawn"
      }. No funds were moved.`
    );
  };

  return (
    <section className="funds-page">
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <button
          type="button"
          className="btn btn-green"
          onClick={() => setFundAction("Add")}
        >
          Add funds
        </button>
        <button
          type="button"
          className="btn btn-blue"
          onClick={() => setFundAction("Withdraw")}
        >
          Withdraw
        </button>
      </div>

      <div className="funds-layout">
        <div className="funds-panel">
          <span>
            <p>Equity</p>
          </span>

          <div className="funds-table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">₹{(totalValue * 0.12).toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">₹{(totalExposure * 0.2).toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">₹{(totalValue * 0.18).toFixed(2)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Investment</p>
              <p>₹{totalInvestment.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Current Value</p>
              <p>₹{totalValue.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>P&L</p>
              <p className={pnl >= 0 ? "profit" : "loss"}>₹{pnl.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>₹{totalExposure.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>₹{(totalValue * 0.1).toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>₹{(totalValue * 0.12 + totalExposure * 0.08).toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="funds-panel funds-panel--commodity">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <button type="button" className="btn btn-blue">
              Open Account
            </button>
          </div>
        </div>
      </div>

      {fundAction && (
        <div className="fund-dialog-backdrop" onClick={closeFundDialog}>
          <section
            className="fund-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fund-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="fund-dialog__close"
              aria-label="Close dialog"
              onClick={closeFundDialog}
            >
              ×
            </button>
            <h2 id="fund-dialog-title">{fundAction} funds</h2>
            <p>
              Frontend demo only. This form does not connect to a payment
              service or move money.
            </p>
            <form onSubmit={handleFundSubmit}>
              <label htmlFor="fund-amount">Amount (₹)</label>
              <input
                autoFocus
                id="fund-amount"
                min="0.01"
                onChange={(event) => {
                  setAmount(event.target.value);
                  setActionMessage("");
                }}
                placeholder="Enter amount"
                required
                step="0.01"
                type="number"
                value={amount}
              />
              {actionMessage && (
                <p className="fund-dialog__message" role="status">
                  {actionMessage}
                </p>
              )}
              <div className="fund-dialog__actions">
                <button className="btn btn-blue" type="submit">
                  Continue demo
                </button>
                <button
                  className="fund-dialog__cancel"
                  onClick={closeFundDialog}
                  type="button"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
};

export default Funds;
