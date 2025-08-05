import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-white text-green-900 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">About Our Multi-Purpose App 🎬🌿</h1>
        <p className="text-lg mb-6 text-center">
          Empowering your lifestyle with eco-conscious food choices and meaningful movie recommendations.
        </p>

        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-2">🌍 Eco-Friendly Food Finder</h2>
            <p>
              Our app helps users make more sustainable food choices by offering access to environmental impact data
              (EcoScores) for thousands of food products worldwide. We aim to encourage mindful consumption and promote a
              healthier planet.
            </p>
            <p className="mt-2">
              We source our data from{" "}
              <a
                href="https://world.openfoodfacts.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 underline hover:text-green-800"
              >
                Open Food Facts
              </a>
              , a collaborative database of food products with nutrition, packaging, and eco-impact info.
            </p>
            <ul className="list-disc list-inside ml-4 mt-3 space-y-1">
              <li>Search food products by name</li>
              <li>Check their EcoScore (A to E)</li>
              <li>Make informed and planet-friendly shopping decisions</li>
              <li>Reduce your environmental footprint</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-2">🎥 Smart Movie Recommender</h2>
            <p>
              Our intelligent movie recommendation system lets you discover movies tailored to your mood, preferences,
              and genres you love. Whether you're in the mood for action, drama, comedy, or something new — we've got you.
            </p>
            <ul className="list-disc list-inside ml-4 mt-3 space-y-1">
              <li>Search by title, genre, or keywords</li>
              <li>Explore trending and top-rated picks</li>
              <li>Get personalized recommendations</li>
              <li>Discover hidden gems across genres</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-2">💡 Why We Built This</h2>
            <p>
              Our goal is to combine everyday usefulness with purpose. By helping users live more consciously — through
              sustainable food choices and joyful entertainment — we hope to improve quality of life while making a positive
              impact on the world.
            </p>
          </section>

          <div className="text-center mt-8">
            <Link
              to="/"
              className="inline-block bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
            >
              🔙 Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
