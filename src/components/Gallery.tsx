import { Card } from "@/components/ui/card";

const Gallery = () => {
  const galleryItems = [
    { title: "Luxury Wedding Invitation", category: "Wedding" },
    { title: "Corporate Business Cards", category: "Business" },
    { title: "Birthday Celebration", category: "Event" },
    { title: "Anniversary Invitation", category: "Wedding" },
    { title: "Premium Letterhead", category: "Corporate" },
    { title: "Award Certificate", category: "Certificate" },
  ];

  return (
    <section id="gallery" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent
                         bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                         animate-gradient-x drop-shadow-lg">
            Our Work
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mt-4">
            A showcase of our finest creations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden cursor-pointer 
                         border border-white/20 rounded-xl 
                         bg-gradient-to-br from-purple-700 via-pink-600 to-red-500/80
                         shadow-[0_10px_25px_rgba(128,0,128,0.2)] 
                         hover:shadow-[0_15px_35px_rgba(255,105,180,0.4)]
                         transition-all duration-300 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] relative flex items-center justify-center overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>

                <div className="text-center p-6 relative z-10">
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-yellow-300 transition-colors duration-300 drop-shadow-[0_0_5px_rgba(0,0,0,0.5)]">
                    {item.title}
                  </h3>
                  <p className="text-white/80">{item.category}</p>
                </div>

                {/* Optional glow border */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-white/30 pointer-events-none"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
