export default function LandingIntro() {
  return (
    <section className="bg-white py-12 px-6 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">Welcome to DealFlix</h1>
      <p className="text-gray-600 max-w-xl mx-auto">
        🔍 Compare prices across platforms and 🎬 get personalized movie recommendations — all in one place.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
        <div className="p-6 border rounded-xl shadow">
          <h2 className="text-xl font-semibold text-gray-800">💸 Price Comparison Tool</h2>
          <p className="text-gray-600 mt-2">
            Problem: Shoppers want the best deals across platforms.
            <br />
            Solution: Compare prices across e-commerce platforms.
            <br />
            Impact: Save money on every purchase.
          </p>
        </div>
        <div className="p-6 border rounded-xl shadow">
          <h2 className="text-xl font-semibold text-gray-800">🎬 Movie Recommendation App</h2>
          <p className="text-gray-600 mt-2">
            Problem: Finding relevant movies is time-consuming.
            <br />
            Solution: Get genre-based suggestions & remember your watch history.
            <br />
            Impact: Smarter, faster entertainment picks.
          </p>
        </div>
      </div>
    </section>
  );
}