function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 text-center py-6 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xl font-bold tracking-tight text-white">
          Movie<span className="text-brand-500">Find</span>
        </span>

        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-sm font-medium">
          <a
            href="#"
            className="text-gray-300 hover:text-white transition-colors duration-200"
          >
            About
          </a>
          <a
            href="https://github.com"
            className="text-gray-300 hover:text-white transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-white transition-colors duration-200"
          >
            Contact
          </a>
        </div>
        <p>&copy; 2026 MovieFind. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
