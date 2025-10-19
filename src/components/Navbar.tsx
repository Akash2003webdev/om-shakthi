import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "Gallery", id: "gallery" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-lg"
          : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-none"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
           <h1 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent 
               bg-gradient-to-r from-yellow-400 via-yellow-400 to-yellow-500 
               animate-gradient-x 
               brightness-125 
               drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]
               hover:drop-shadow-[0_0_25px_rgba(255,255,255,0.9)]
               transition-all duration-500">
  Om Shakthi Printers
</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`font-medium transition-all duration-300 hover:text-white hover:scale-105 text-white/90`}
              >
                {link.name}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-bold shadow-lg hover:scale-105 transition-transform duration-300 px-6 py-2 rounded-lg"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-6 animate-fade-in bg-gradient-to-b from-purple-500 via-pink-500 to-red-500 rounded-b-xl shadow-lg mt-2">
            <div className="flex flex-col gap-4 p-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="font-medium text-white hover:text-yellow-300 hover:scale-105 transition-transform duration-300 text-left py-2"
                >
                  {link.name}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 text-white font-bold shadow-lg hover:scale-105 transition-transform duration-300 w-full py-2 rounded-lg"
              >
                Get Quote
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
