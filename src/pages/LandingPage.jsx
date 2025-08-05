import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="bg-white text-gray-800">
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-green-100 to-white">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-green-700 mb-6"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Welcome to DealFlix
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Discover top eco-friendly products and trending movies in one simple platform.
        </motion.p>
        <motion.div
          className="flex space-x-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Link
            to="/finder"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full transition"
          >
            Explore Eco Finder
          </Link>
          <Link
            to="/movies"
            className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-6 py-3 rounded-full transition"
          >
            Browse Movie Picks
          </Link>
        </motion.div>
      </section>

      <section className="py-20 px-6 bg-white text-center">
        <motion.h2
          className="text-3xl font-bold mb-8 text-gray-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          How It Works
        </motion.h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { title: "Search", desc: "Find eco-products or movies tailored to your interests." },
            { title: "Filter", desc: "Use filters to narrow results by genre, certification, or rating." },
            { title: "Discover", desc: "Explore verified products and watchlists recommended by AI." },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="p-6 rounded-xl shadow hover:shadow-lg bg-gray-50"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.2 }}
            >
              <h3 className="text-xl font-semibold text-green-700 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-green-50 text-center">
        <motion.h2
          className="text-3xl font-bold mb-8 text-gray-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Features You’ll Love
        </motion.h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Eco Certification Filters",
              desc: "Filter products by certifications like USDA Organic, Fair Trade, and more.",
            },
            {
              title: "AI Movie Recommendations",
              desc: "Smart suggestions based on your previous likes and genre preferences.",
            },
            {
              title: "Fast & Lightweight",
              desc: "Built with performance-first UI and smooth transitions.",
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              className="p-6 bg-white shadow rounded-xl hover:shadow-xl transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-3 text-green-700">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
