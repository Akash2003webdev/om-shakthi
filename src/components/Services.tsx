import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Briefcase, Gift, FileText, Award, Palette } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: "Wedding Invitations",
      description: "Elegant designs for your perfect day, customized to match your wedding theme and style.",
    },
    {
      icon: Briefcase,
      title: "Business Cards",
      description: "Professional cards that make a lasting impression with premium finishes and materials.",
    },
    {
      icon: Gift,
      title: "Event Invitations",
      description: "Custom invitations for birthdays, anniversaries, and all special celebrations.",
    },
    {
      icon: FileText,
      title: "Letterheads",
      description: "Corporate stationery that reflects your brand's identity with precision.",
    },
    {
      icon: Award,
      title: "Certificates",
      description: "High-quality certificates for awards, achievements, and formal recognitions.",
    },
    {
      icon: Palette,
      title: "Custom Printing",
      description: "Bespoke printing solutions tailored to your unique requirements and vision.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent
                         bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                         animate-gradient-x drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">
            Our Services
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mt-4">
            Comprehensive printing solutions for all your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group relative border border-white/20 rounded-xl 
                         bg-gradient-to-br from-purple-700 via-pink-600 to-red-500/80
                         shadow-[0_10px_25px_rgba(128,0,128,0.2)] hover:shadow-[0_15px_35px_rgba(255,105,180,0.4)]
                         transition-all duration-300 hover:-translate-y-2 animate-fade-in overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-red-500
                                flex items-center justify-center mb-4 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.7)]
                                transition-all duration-300">
                  <service.icon className="text-white" size={28} />
                </div>
                <CardTitle className="text-2xl text-white font-bold drop-shadow-[0_0_5px_rgba(0,0,0,0.5)]">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/90 text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>

              {/* Optional glow border effect */}
              <div className="absolute inset-0 rounded-xl border-2 border-transparent 
                              group-hover:border-white/30 pointer-events-none"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
