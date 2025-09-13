// components/Dashboard/RevenueCard.jsx
const RevenueCard = ({ title, value, percentage }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <p className="text-gray-500 text-sm">{title}</p>
      <div className="flex justify-between items-center mt-2">
        <h3 className="text-xl font-bold">{value}</h3>
        <span className="text-green-500 text-sm">{percentage}</span>
      </div>
    </div>
  );
};

export default RevenueCard;
