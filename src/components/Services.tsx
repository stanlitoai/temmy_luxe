import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Classic Manicure",
    description: "Professional nail care with polish application and cuticle treatment",
    features: ["Nail shaping", "Cuticle care", "Polish application", "Hand massage"],
  },
  {
    title: "Gel Nails",
    description: "Long-lasting gel polish for durability and shine",
    features: ["UV/LED curing", "Chip-resistant", "Lasts 2-3 weeks", "Natural look"],
  },
  {
    title: "Nail Extensions",
    description: "Beautiful length and shape with acrylic or gel extensions",
    features: ["Custom length", "Various shapes", "Durable finish", "Professional application"],
  },
  {
    title: "Nail Art Design",
    description: "Custom artistic designs to express your unique style",
    features: ["Hand-painted art", "Embellishments", "3D designs", "Seasonal themes"],
  },
  {
    title: "French Manicure",
    description: "Timeless elegance with classic or modern French tips",
    features: ["Classic or colored tips", "Clean lines", "Elegant finish", "Perfect for any occasion"],
  },
  {
    title: "Luxury Pedicure",
    description: "Complete foot care treatment with relaxation and beautification",
    features: ["Foot soak", "Exfoliation", "Massage", "Polish application"],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground animate-slide-up">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up">
            Explore our range of professional nail care services designed to pamper and beautify
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
