function Navbar({ activeTab, setActiveTab, theme, setTheme }) {
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const navLinks = [
    { name: "All Movies", id: "all" },
    { name: "Favorites", id: "favorites" },
  ];

  return (
    <nav className="w-full bg-transparent pt-4 pb-2">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand Name */}
          <div className="flex items-center font-bold text-xl sm:text-2xl tracking-wide">
            <span
              className={theme === "dark" ? "text-white" : "text-neutral-900"}
            >
              Movie
            </span>
            <span className="text-brand-500">Find</span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`text-sm font-medium transition-colors cursor-pointer hover:text-brand-500 ${
                  activeTab === link.id
                    ? theme === "dark"
                      ? "text-white font-semibold"
                      : "text-neutral-900 font-semibold"
                    : theme === "dark"
                      ? "text-white/70"
                      : "text-neutral-600"
                }`}
              >
                {link.name}
              </button>
            ))}

            {/* Fully Functional Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                theme === "dark"
                  ? "bg-white/10 hover:bg-white/20 text-white"
                  : "bg-neutral-200 hover:bg-neutral-300 text-neutral-800"
              }`}
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
