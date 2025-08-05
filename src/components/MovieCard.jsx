export default function MovieCard({ movie }) {
  const placeholderImage = "https://ui-avatars.com/api/?name=Movie&background=random&size=300";

  return (
    <div className="border border-blue-100 rounded-xl p-4 shadow-lg hover:shadow-xl transition duration-300 bg-white">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : placeholderImage}
        alt={movie.Title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = placeholderImage;
        }}
        className="w-full h-64 object-cover rounded-lg mb-3"
      />
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-lg mb-1 text-blue-800 line-clamp-2">{movie.Title}</h3>
        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">
          {movie.Type?.toUpperCase()}
        </span>
      </div>
      <p className="text-gray-500 text-sm">{movie.Year}</p>
    </div>
  );
}
