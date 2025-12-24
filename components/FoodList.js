export default function FoodList({ items }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="font-medium mb-4">Most Ordered Food</h3>

      <ul className="space-y-4">
        {items.map((food, index) => (
          <li key={index} className="flex justify-between">
            <span>{food.name}</span>
            <span className="text-gray-500">{food.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
