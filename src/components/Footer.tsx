const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-12 border-t border-white/20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          {/* Logo / Brand */}
          <h3 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent
                         bg-gradient-to-r from-yellow-200 via-yellow-200 to-yellow-200
                         animate-shimmer drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]
                         mb-4">
            Om Shakthi Printers
          </h3>

          {/* Description */}
          <p className="text-yellow-300 drop-shadow-[0_0_10px_rgba(255,215,0,0.6)] mb-6 text-lg">
            Premium Invitation & Printing Services
          </p>

          {/* Copyright */}
          <p className="text-yellow-200/80 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)] text-sm">
            © {new Date().getFullYear()} Om Shakthi Printers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
