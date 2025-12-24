export default function StatCard({ title, value, change }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center">
        <h3 className="text-gray-600">{title}</h3>
        <button className="text-blue-500 text-sm">View Report</button>
      </div>

      <p className="text-2xl font-bold mt-2">{value}</p>
      <p
        className={`text-sm mt-1 ${
          change.startsWith("+") ? "text-green-500" : "text-red-500"
        }`}
      >
        {change} vs last week
      </p>

      <div className="mt-4 h-24 bg-gray-100 rounded flex items-center justify-center text-gray-400">
        Chart Placeholder
      </div>
    </div>
  );
}
