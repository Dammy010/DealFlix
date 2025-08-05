export default function EcoProductCard({ item }) {
  return (
    <div className="bg-white border border-green-200 rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col">
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover rounded-lg mb-3"
        />
      )}
      <h3 className="text-lg font-semibold text-green-800 mb-1">{item.name}</h3>
      <p className="text-sm text-gray-600 mb-2">
        Eco Score:{" "}
        <span className="text-green-600 font-bold">{item.ecoScore}</span>
      </p>
      <a
        href={`https://world.openfoodfacts.org/product/${item.code}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto text-sm text-blue-600 hover:underline"
      >
        🔍 View more
      </a>
    </div>
  );
}
