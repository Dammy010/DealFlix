import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "24448a7b";

export default function MovieRecommendation() {
  const [genre, setGenre] = useState("All");
  const [language, setLanguage] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("watchHistory")) || [];
    setHistory(stored);
  }, []);

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
  }, [genre, language, searchTerm]);

  useEffect(() => {
    if (genre === "All" && language === "All" && !searchTerm) return;

    const fetchMovies = async () => {
      setLoading(true);
      setError("");
      try {
        let keyword = "";

        if (searchTerm) {
          keyword = searchTerm.trim();
        } else {
          const parts = [];
          if (genre !== "All") parts.push(genre);
          if (language !== "All") parts.push(language);
          keyword = parts.join(" ");
        }

        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${keyword}&page=${page}`);
        const data = await res.json();

        if (data.Response === "True") {
          setMovies((prev) => [...prev, ...data.Search]);
          setHasMore(data.Search.length === 10);
        } else {
          if (page === 1) setMovies([]);
          setHasMore(false);
          setError(data.Error || "No more movies found.");
        }
      } catch (err) {
        setError("Failed to fetch movies. Check your internet connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [genre, language, searchTerm, page]);

  const handleScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 && hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasMore, loading]);

  const handleWatch = async (movie) => {
    const exists = history.find((m) => m.imdbID === movie.imdbID);
    if (!exists) {
      const updated = [...history, movie];
      setHistory(updated);
      localStorage.setItem("watchHistory", JSON.stringify(updated));
    }

    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`);
      const data = await res.json();
      setSelectedMovie(data);
    } catch {
      alert("Failed to fetch full movie details.");
    }
  };

  const closeModal = () => setSelectedMovie(null);

  return (
    <div className="p-6 max-w-6xl mx-auto bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">🎬 Movie Recommendations</h2>

     <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center items-center">
  <select
    value={genre}
    onChange={(e) => setGenre(e.target.value)}
    className="p-3 border border-blue-300 rounded-lg shadow-sm focus:ring focus:ring-blue-200"
  >
    <option>All</option>
    <option>Action</option>
    <option>Comedy</option>
    <option>Drama</option>
    <option>Romance</option>
    <option>Sci-Fi</option>
    <option>Horror</option>
    <option>Adventure</option>
    <option>Animation</option>
    <option>Thriller</option>
    <option>Documentary</option>
    <option>Crime</option>
    <option>Fantasy</option>
    <option>Biography</option>
    <option>Musical</option>
    <option>Mystery</option>
    <option>Western</option>
    <option>War</option>
    <option>Sport</option>
    <option>Nollywood</option>
    <option>English</option>
    <option>Korean</option>
    <option>Hindi</option>
    <option>Chinese</option>
    <option>Japanese</option>
    <option>French</option>
    <option>Spanish</option>
  </select>

  <input
    type="text"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    placeholder="Search by title..."
    className="p-3 border border-blue-300 rounded-lg shadow-sm flex-1 focus:ring focus:ring-blue-200"
  />

  {(genre !== "All" || searchTerm) && (
    <button
      onClick={() => {
        setGenre("All");
        setSearchTerm("");
      }}
      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 shadow-sm transition"
    >
      Clear
    </button>
  )}
</div>


      {loading && <p className="text-blue-500 text-center mb-4">Loading movies...</p>}
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
        {movies.map((movie) => (
          <div key={movie.imdbID} onClick={() => handleWatch(movie)} className="cursor-pointer">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>

      {selectedMovie && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white max-w-lg w-full p-6 rounded-xl shadow-2xl relative animate-fade-in">
            <button onClick={closeModal} className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-xl">
              ✕
            </button>
            <img
              src={selectedMovie.Poster !== "N/A" ? selectedMovie.Poster : "https://via.placeholder.com/150"}
              alt={selectedMovie.Title}
              className="w-full h-72 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold text-blue-800 mb-2">{selectedMovie.Title}</h2>
            <p className="text-sm text-gray-600 mb-2">
              {selectedMovie.Year} • {selectedMovie.Genre} • {selectedMovie.Runtime}
            </p>
            <p className="mb-2 text-gray-700">{selectedMovie.Plot}</p>
            <p className="text-sm text-gray-600">Director: {selectedMovie.Director}</p>
            <p className="text-sm text-gray-600">Actors: {selectedMovie.Actors}</p>
            <p className="text-sm text-gray-600">IMDb Rating: {selectedMovie.imdbRating}</p>
          </div>
        </div>
      )}
    </div>
  );
}