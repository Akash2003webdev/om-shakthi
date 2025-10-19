import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import React from "react";
import bgImage from "../Img/img.jpg";

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center "
        style={{ backgroundImage: `url(${bgImage})`, backgroundAttachment: "fixed" }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />

      {/* Decorative glow */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center animate-slide-up">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 text-white px-4 py-2 rounded-full mb-6 shadow-lg">
          <Sparkles size={16} />
          <span className="text-sm font-medium">Premium Printing Services</span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-black">
          Elegant Invitations
          <br />
          <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Crafted to Perfection
          </span>
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-blue/90 mb-10 max-w-2xl mx-auto">
          Transform your special moments into lasting memories with our premium invitation printing services.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-bold shadow-lg hover:scale-105 transition-transform duration-300 text-lg px-8"
          >
            Get Started
            <ArrowRight className="ml-2" size={20} />
          </Button>

          <Button
            onClick={scrollToServices}
            size="lg"
            variant="outline"
            className="text-lg px-8 border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-all duration-300"
          >
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
