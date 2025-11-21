import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-nails.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Luxury nail art" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            Luxury Nail Art
            <span className="block text-primary mt-2">By TEMMY</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Transform your nails into stunning works of art. Professional nail care with a luxurious touch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={scrollToContact} size="lg" className="bg-gold hover:bg-gold/90 text-lg">
              Book Your Appointment
            </Button>
            <Button onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })} variant="outline" size="lg" className="text-lg">
              View Portfolio
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
