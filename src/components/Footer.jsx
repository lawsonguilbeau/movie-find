function Footer({ theme }) {
  const isDark = theme === "dark";

  return (
    <footer
      className={`w-full bg-transparent py-6 mt-auto border-t ${isDark ? "border-white/5 text-white/60" : "border-neutral-200 text-neutral-600"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        {/* Brand */}
        <div
          className={`font-semibold tracking-wide ${isDark ? "text-white" : "text-neutral-900"}`}
        >
          Movie<span className="text-brand-500">Find</span>
        </div>

        {/* Links */}
        <div
          className={`flex items-center gap-6 ${isDark ? "text-white/70" : "text-neutral-700"}`}
        >
          <a href="#" className="hover:text-brand-500 transition-colors">
            About
          </a>
          <a href="#" className="hover:text-brand-500 transition-colors">
            GitHub
          </a>
          <a href="#" className="hover:text-brand-500 transition-colors">
            Contact
          </a>
        </div>

        {/* Copyright */}
        <div
          className={`text-xs sm:text-sm ${isDark ? "text-white/50" : "text-neutral-500"}`}
        >
          © {new Date().getFullYear()} MovieFind
        </div>
      </div>
    </footer>
  );
}

export default Footer;
