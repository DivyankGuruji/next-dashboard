import Image from "next/image";

export default function MostOrderedFood({ items }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-gray-700 font-medium">
        Most Ordered Food
      </h3>
      <p className="text-sm text-gray-500 mt-1">
        Adipiscing elit, sed do eiusmod tempor
      </p>

      <ul className="mt-6 divide-y divide-gray-200">
        {items.map((food, i) => (
          <li
            key={i}
            className="flex items-center justify-between py-4"
          >
            <div className="flex items-center gap-4">
              <Image
                src={food.image}
                alt={food.name}
                width={44}
                height={44}
                className="rounded-full object-cover"
              />

              <span className="text-gray-800 text-sm font-medium">
                {food.name}
              </span>
            </div>

            <span className="text-sm text-gray-600">
              {food.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
