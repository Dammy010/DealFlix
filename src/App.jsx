import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import MovieRecommendation from "./pages/MovieRecommendation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EcoFriendlyProductFinder from "./pages/EcoFriendlyProductFinder";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/movies" element={<MovieRecommendation />} />
            <Route path="/finder" element={<EcoFriendlyProductFinder />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}