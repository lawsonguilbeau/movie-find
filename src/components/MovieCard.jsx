import { useState, useEffect } from "react";

function MovieCard({ movie, isFavorite, onToggleFavorite, theme = "dark" }) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [movie.Poster]);

  const isSeries = movie.Type?.toLowerCase() === "series";
  const isDark = theme === "dark";
  const hasValidPoster =
    movie.Poster &&
    movie.Poster !== "N/A" &&
    movie.Poster.startsWith("http") &&
    !imageError;

  return (
    <div
      className={`relative overflow-hidden min-h-80 sm:min-h-96 rounded-2xl sm:rounded-3xl border shadow-xl transition hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between ${
        isDark
          ? "bg-white/10 border-white/10 hover:border-brand-500/50"
          : "bg-white border-neutral-200 hover:border-brand-500/50"
      }`}
    >
      <div className="flex flex-col flex-1">
        {/* Poster / Placeholder Section */}
        <div className="relative w-full h-56 sm:h-72 bg-neutral-950 overflow-hidden flex flex-col items-center justify-center">
          {hasValidPoster ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              onError={() => setImageError(true)}
              className="absolute inset-0 w-full h-full object-cover block"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-neutral-950 my-auto">
              <svg
                className="w-10 h-10 mb-3 text-white/60 stroke-current shrink-0"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              <span className="text-sm font-bold tracking-wide text-white px-2 text-center line-clamp-3 w-full">
                {movie.Title}
              </span>
            </div>
          )}

          {/* Type / Genre Badge */}
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide capitalize backdrop-blur-md shadow-md text-white z-20 ${
              isSeries
                ? "bg-brand-600/90"
                : "bg-brand-950/80 border border-brand-500/40"
            }`}
          >
            {movie.Type || "Movie"}
          </span>
        </div>

        {/* Card Footer Details */}
        <div className="p-3 sm:p-4 flex flex-col justify-between flex-1">
          <h2
            className={`text-sm sm:text-base font-semibold leading-tight line-clamp-1 ${
              isDark ? "text-white" : "text-neutral-900"
            }`}
          >
            {movie.Title}
          </h2>
          <p
            className={`text-xs sm:text-sm mt-1 ${
              isDark ? "text-white/60" : "text-neutral-500"
            }`}
          >
            {movie.Year}
          </p>
        </div>
      </div>

      {/* Favorite Button */}
      <button
        onClick={() => onToggleFavorite(movie)}
        className={`absolute top-3 right-3 w-8 h-8 sm:w-10 sm:h-10 rounded-full border-0 text-lg sm:text-xl backdrop-blur cursor-pointer transition hover:scale-110 hover:bg-brand-600 hover:text-white flex items-center justify-center z-20 ${
          isDark
            ? "bg-black/65 text-brand-500"
            : "bg-white/80 text-brand-600 shadow-md"
        }`}
        aria-label="Favorite"
      >
        {isFavorite ? "♥" : "♡"}
      </button>
    </div>
  );
}

export default MovieCard;
