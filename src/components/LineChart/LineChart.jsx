import React from "react";
import { Chart } from "react-google-charts";

const LineChart = ({ historicalData }) => {
  if (!historicalData || !historicalData.prices) return null;

  // Format data for Google Charts
  const chartData = [
    ["Date", "Price (USD)"],
    ...historicalData.prices.map(([timestamp, price]) => [
      new Date(timestamp).toLocaleDateString(),
      price,
    ]),
  ];

  const options = {
    title: "Price Trend (Last 10 Days)",
    curveType: "function",
    legend: { position: "bottom" },
    backgroundColor: "#111",
    colors: ["#00c853"],
    hAxis: { textStyle: { color: "#fff" } },
    vAxis: { textStyle: { color: "#fff" } },
    titleTextStyle: { color: "#fff" },
  };

  return (
    <Chart
      chartType="LineChart"
      width="100%"
      height="400px"
      data={chartData}
      options={options}
    />
  );
};

export default LineChart;
