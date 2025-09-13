// components/Dashboard/BalanceChart.jsx
const BalanceChart = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <div className="flex justify-between mb-2">
        <h3 className="text-lg font-semibold">Ascendia Balance</h3>
        <button className="text-indigo-600 text-sm">See all</button>
      </div>
      <p className="text-2xl font-bold">$72,858.00 <span className="text-green-500 text-sm">+12%</span></p>
      <div className="mt-4 text-gray-400 text-center">[ Chart Placeholder ]</div>
    </div>
  );
};

export default BalanceChart;
