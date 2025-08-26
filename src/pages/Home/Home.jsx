import React, { useContext, useEffect, useState } from 'react';
import './Home.css';
import { CoinContext } from './../../content/CoinContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const { allCoin, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [historicalData, setHistoricalData] = useState(null);

  useEffect(() => {
    setDisplayCoin(allCoin);
  }, [allCoin]);

  // Update search suggestions
  useEffect(() => {
    if (search.trim() === '') {
      setSuggestions([]);
      setDisplayCoin(allCoin);
    } else {
      const filteredCoins = allCoin.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.symbol.toLowerCase().includes(search.toLowerCase())
      );
      setSuggestions(filteredCoins.slice(0, 6)); // Show max 6 suggestions
      setDisplayCoin(filteredCoins);
    }
  }, [search, allCoin]);

  // Fetch historical data for a selected coin
  const fetchHistoricalData = async (coinId) => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10`
      );
      const data = await response.json();
      setHistoricalData(data);
      console.log('Historical Data for', coinId, data);
    } catch (err) {
      console.error('Error fetching historical data:', err);
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (coin) => {
    setSearch(coin.name);
    setSuggestions([]);
    fetchHistoricalData(coin.id);
  };

  return (
    <div className="home">
      <div className="hero">
        <h1>
          Largest <br /> Crypto MarketPlace
        </h1>
        <p>Welcome to the world's largest crypto marketplace</p>
        <form onSubmit={(e) => e.preventDefault()} className="search-container">
          <input
            type="text"
            placeholder="Search crypto"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
          {/* Suggestions dropdown */}
          {suggestions.length > 0 && (
            <ul className="suggestions-list">
              {suggestions.map((coin) => (
                <li key={coin.id} onClick={() => handleSuggestionClick(coin)}>
                  <img src={coin.image} alt={coin.name} />
                  <span>
                    {coin.name} ({coin.symbol.toUpperCase()})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>

      <div className="crypto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p>24H Change</p>
          <p>Market Cap</p>
        </div>
        {displayCoin.slice(0, 10).map((item, index) => (
          <Link
            to={`/coin/${item.id}`}
            key={index}
            className="table-layout coin-row"
          >
            <p>{item.market_cap_rank}</p>
            <div className="coin-info">
              <img src={item.image} alt={item.name} />
              <p>
                {item.name} - {item.symbol.toUpperCase()}
              </p>
            </div>
            <p>
              {currency.symbol}{' '}
              {item.current_price.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <p
              className={
                item.price_change_percentage_24h >= 0 ? 'positive' : 'negative'
              }
            >
              {Math.floor(item.price_change_percentage_24h * 100) / 100}%
            </p>
            <p>
              {currency.symbol} {item.market_cap.toLocaleString('en-US')}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;