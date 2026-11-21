import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import useDebounce from "./hooks/useDebounce";
import useLocalStorage from "./hooks/useLocalStorage";

const API_KEY = "99438daf";

function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const [tab, setTab] = useState("all");

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    let ignore = false;
    if (debouncedQuery.trim() === "") {
      setMovies([]);
      setError(null);
      setLoading(false);
      return () => {
        ignore = true;
      };
    }
    setLoading(true);
    setError(null);
    fetch(`http://www.omdbapi.com/?apikey=${API_KEY}&s=${debouncedQuery}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (!ignore) {
          setMovies(data.Search || []);
        }
      })
      .catch((error) => {
        if (!ignore) {
          setError(error.message);
          setMovies([]);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });
  }, [debouncedQuery]);

  function toggleFavorite(movie) {
    const alreadyFavorite = favorites.some(
      (favorite) => favorite.imdbID === movie.imdbID,
    );
    if (alreadyFavorite) {
      setFavorites(
        favorites.filter((favorite) => favorite.imdbID !== movie.imdbID),
      );
    } else {
      setFavorites([...favorites, movie]);
    }
  }

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-tr from-[#1a0b2e] via-neutral-950 to-black text-neutral-100"
          : "bg-gradient-to-tr from-purple-100 via-neutral-100 to-white text-neutral-900"
      }`}
    >
      <Navbar
        activeTab={tab}
        setActiveTab={setTab}
        theme={theme}
        setTheme={setTheme}
      />

      <main className="flex-1 max-w-[1180px] w-full mx-auto px-4 sm:px-6 py-6">
        <SearchBar
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          theme={theme}
        />

        {tab === "favorites" ? (
          favorites.length === 0 ? (
            <div
              className={`text-center mt-16 ${isDark ? "text-white/50" : "text-neutral-500"}`}
            >
              <p className="text-sm sm:text-base">
                No favorite movies saved yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mt-8">
              {favorites.map((movie) => (
                <MovieCard
                  movie={movie}
                  onToggleFavorite={toggleFavorite}
                  isFavorite={true}
                  key={movie.imdbID}
                  theme={theme}
                />
              ))}
            </div>
          )
        ) : query.trim() === "" ? (
          <div
            className={`text-center mt-16 ${isDark ? "text-white/50" : "text-neutral-500"}`}
          >
            <p className="text-sm sm:text-base">
              Start typing above to discover movies and shows.
            </p>
          </div>
        ) : loading ? (
          <p className="text-center text-lg mt-12">Loading...</p>
        ) : error ? (
          <p className="text-center text-lg mt-12 text-red-500">{error}</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mt-8">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onToggleFavorite={toggleFavorite}
                isFavorite={favorites.some(
                  (favorite) => favorite.imdbID === movie.imdbID,
                )}
                theme={theme}
              />
            ))}
          </div>
        )}
      </main>

      <Footer theme={theme} />
    </div>
  );
}

export default App;
