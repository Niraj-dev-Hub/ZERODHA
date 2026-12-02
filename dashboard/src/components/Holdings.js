import React, { useEffect, useState } from "react";
import axios from "axios";
import VerticalGraph from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    axios
      .get("https://zerodha-backend-ucqv.onrender.com/allHoldings", {
        withCredentials: true,
      })
      .then(({ data }) => setAllHoldings(data))
      .catch((error) => console.error("Holdings fetch failed:", error));
  }, []);

  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + Number(stock.avg || 0) * Number(stock.qty || 0),
    0
  );
  const currentValue = allHoldings.reduce(
    (total, stock) => total + Number(stock.price || 0) * Number(stock.qty || 0),
    0
  );
  const profitLoss = currentValue - totalInvestment;
  const profitLossPercent = totalInvestment
    ? (profitLoss / totalInvestment) * 100
    : 0;
  const chartData = {
    labels: allHoldings.map((stock) => stock.name),
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => Number(stock.price || 0)),
        backgroundColor: "rgba(136, 132, 216, 0.6)",
      },
    ],
  };

  return (
    <section className="holdings-page">
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. Val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const quantity = Number(stock.qty || 0);
              const average = Number(stock.avg || 0);
              const price = Number(stock.price || 0);
              const stockValue = price * quantity;
              const stockProfit = stockValue - average * quantity;

              return (
                <tr key={`${stock.name}-${index}`}>
                  <td>{stock.name}</td>
                  <td>{quantity}</td>
                  <td>{average.toFixed(2)}</td>
                  <td>{price.toFixed(2)}</td>
                  <td>{stockValue.toFixed(2)}</td>
                  <td className={stockProfit >= 0 ? "profit" : "loss"}>
                    {stockProfit.toFixed(2)}
                  </td>
                  <td className={stockProfit >= 0 ? "profit" : "loss"}>
                    {stock.net}
                  </td>
                  <td className={stock.isLoss ? "loss" : "profit"}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="holdings-summary">
        <div>
          <h5>₹{totalInvestment.toFixed(2)}</h5>
          <p>Total investment</p>
        </div>
        <div>
          <h5>₹{currentValue.toFixed(2)}</h5>
          <p>Current value</p>
        </div>
        <div>
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            ₹{profitLoss.toFixed(2)} ({profitLossPercent >= 0 ? "+" : ""}
            {profitLossPercent.toFixed(2)}%)
          </h5>
          <p>P&amp;L</p>
        </div>
      </div>

      <div className="holdings-chart">
        <VerticalGraph data={chartData} />
      </div>
    </section>
  );
};

export default Holdings;
