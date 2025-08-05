import { useState } from "react";
import EcoProductCard from "../components/EcoProductCard";

export default function EcoFriendlyProductFinder() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [ecoFilter, setEcoFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  const searchFoods = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
          query
        )}&search_simple=1&action=process&json=1`
      );
      const data = await res.json();
      const products = data.products || [];
      const mapped = products.map((p) => ({
        name: p.product_name || "Unknown",
        ecoScore: p.ecoscore_grade?.toUpperCase() || "N/A",
        image: p.image_small_url,
        code: p.code,
      }));
      setResults(mapped);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Search failed. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setError("");
    setEcoFilter("All");
  };

  const filteredResults =
    ecoFilter === "All"
      ? results
      : results.filter((item) => item.ecoScore === ecoFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-white p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-green-800">
          🌿 Eco-Friendly Food Finder
        </h2>

        <div className="mb-4 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search a food product..."
            className="flex-1 border border-green-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchFoods()}
          />
          <button
            onClick={searchFoods}
            className="px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Search
          </button>
          <button
            onClick={clearSearch}
            className="px-4 py-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
          >
            Clear
          </button>
        </div>

        {error && (
          <p className="text-red-600 text-center mb-4 font-medium">{error}</p>
        )}

        {loading ? (
          <div className="flex justify-center items-center mt-10">
            <div className="w-12 h-12 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredResults.map((item, i) => (
              <EcoProductCard key={i} item={item} />
            ))}
          </div>
        )}

        {results.length > 0 && filteredResults.length === 0 && !loading && (
          <p className="text-gray-500 text-center mt-4">
            No products match the selected filter.
          </p>
        )}
      </div>
    </div>
  );
}
