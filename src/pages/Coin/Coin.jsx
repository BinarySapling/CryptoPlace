import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LineChart from "../../components/LineChart/LineChart";
import './Coin.css';

const Coin = () => {
  const { coinId } = useParams();
  const [coinData, setCoinData] = useState(null);
  const [historicalData, setHistoricalData] = useState(null);

  const options = {
    method: "GET",
   headers: {
  accept: "application/json",
  "x-cg-demo-api-key": import.meta.env.VITE_API_KEY,
},
  };

  useEffect(() => {
    // Fetch coin details
    fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`, options)
      .then((res) => res.json())
      .then((res) => setCoinData(res))
      .catch((err) => console.error(err));

    // Fetch historical market chart
    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=10`,
      options
    )
      .then((res) => res.json())
      .then((res) => setHistoricalData(res))
      .catch((err) => console.error(err));
  }, [coinId]);

  if (!coinData || !historicalData) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
        <p>Loading coin data...</p>
      </div>
    );
  }

  return (
    <div className="coin-page">
      <div className="coin-card">
        <div className="coin-header">
          <img src={coinData.image.large} alt={coinData.name} />
          <div>
            <h1>
              {coinData.name} <span className="symbol">({coinData.symbol.toUpperCase()})</span>
            </h1>
          </div>
        </div>

        <div className="coin-info">
          <div className="info-item">
            <span className="label">Current Price</span>
            <span>${coinData.market_data.current_price.usd.toLocaleString()}</span>
          </div>
          <div className={`info-item ${coinData.market_data.price_change_percentage_24h >= 0 ? "green" : "red"}`}>
            <span className="label">24h Change</span>
            <span>{coinData.market_data.price_change_percentage_24h.toFixed(2)}%</span>
          </div>
          <div className="info-item">
            <span className="label">Market Cap</span>
            <span>${coinData.market_data.market_cap.usd.toLocaleString()}</span>
          </div>
        </div>

        {/* Chart */}
        <div style={{ marginTop: "30px" }}>
          <LineChart historicalData={historicalData} />
        </div>
      </div>
    </div>
  );
};

export default Coin;