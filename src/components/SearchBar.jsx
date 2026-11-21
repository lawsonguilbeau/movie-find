function SearchBar({ value, onChange, theme }) {
  const isDark = theme === "dark";

  return (
    <div className="text-center mb-8">
      <h1
        className={`text-7xl font-medium leading-none tracking-tight mt-8 mb-6 ${isDark ? "text-white" : "text-neutral-900"}`}
      >
        Find Movies
      </h1>
      <input
        type="text"
        placeholder="Search by title"
        value={value}
        onChange={onChange}
        className={`w-full max-w-xl mx-auto block px-5 py-3 rounded-full border outline-none backdrop-blur-lg text-lg transition-colors ${
          isDark
            ? "border-white/10 bg-white/10 text-white placeholder:text-white/40 focus:border-brand-600/90 focus:ring-4 focus:ring-brand-600/20"
            : "border-neutral-300 bg-white/80 text-neutral-900 placeholder:text-neutral-400 focus:border-brand-600 focus:ring-4 focus:ring-brand-600/20 shadow-sm"
        }`}
      />
    </div>
  );
}

export default SearchBar;
