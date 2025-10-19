import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  const features = [
    "Premium quality printing materials",
    "Custom designs tailored to your needs",
    "Quick turnaround time",
    "Competitive pricing",
    "Expert design consultation",
    "Customer satisfaction guaranteed",
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6
                           bg-clip-text text-transparent
                           bg-gradient-to-r from-red-400 via-purple-500 to-green-400
                           drop-shadow-[0_0_15px_rgba(255,255,200,0.7)]">
              About Us
            </h2>
            <p className="text-blue-600 drop-shadow-[0_0_5px_rgba(0,0,255,0.5)] mb-6 leading-relaxed text-lg">
              Om Shakthi Printers has been serving the community with excellence in printing services for years. 
              We specialize in creating beautiful, memorable invitations and printed materials that capture 
              the essence of your special moments.
            </p>
            <p className="text-purple-600 drop-shadow-[0_0_5px_rgba(128,0,128,0.5)] mb-8 leading-relaxed text-lg">
              Our commitment to quality, attention to detail, and customer satisfaction has made us a 
              trusted name in premium printing services. We combine traditional craftsmanship with modern 
              technology to deliver exceptional results every time.
            </p>
          </div>

          {/* Features Card */}
          <Card className="animate-fade-in shadow-[0_10px_25px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)] rounded-xl border border-gray-200 bg-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6
                             bg-clip-text text-transparent
                             bg-gradient-to-r from-red-400 via-purple-500 to-green-400
                             drop-shadow-[0_0_10px_rgba(255,255,200,0.7)]">
                Why Choose Us
              </h3>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 
                      className="text-yellow-400 drop-shadow-[0_0_8px_rgba(255,255,0,0.7)] mt-1 flex-shrink-0" 
                      size={24} 
                    />
                    <span className="text-blue-500/90 drop-shadow-[0_0_3px_rgba(0,0,255,0.5)] text-lg">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
