import { Sparkles, Heart, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground animate-slide-up">
            About TEMMY Luxe Nails
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 animate-slide-up">
            Welcome to my nail artistry journey! I'm passionate about creating beautiful, luxurious nail designs that make you feel confident and glamorous. Every set of nails is a unique masterpiece crafted with care, precision, and love.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="p-6 rounded-2xl bg-card hover:shadow-xl transition-shadow animate-fade-in">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Premium Quality</h3>
              <p className="text-muted-foreground">
                Only the finest products and materials for long-lasting, stunning results
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-card hover:shadow-xl transition-shadow animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Personalized Care</h3>
              <p className="text-muted-foreground">
                Each design is customized to match your style and personality perfectly
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-card hover:shadow-xl transition-shadow animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Expert Artistry</h3>
              <p className="text-muted-foreground">
                Professional nail tech bringing creativity and expertise to every appointment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
