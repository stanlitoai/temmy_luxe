import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">TEMMY Luxe Nails</h3>
              <p className="text-muted-foreground">
                Professional nail artistry with a luxurious touch. Creating beautiful nails, one design at a time.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })} className="text-muted-foreground hover:text-primary transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className="text-muted-foreground hover:text-primary transition-colors">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })} className="text-muted-foreground hover:text-primary transition-colors">
                    Gallery
                  </button>
                </li>
                <li>
                  <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="text-muted-foreground hover:text-primary transition-colors">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="tel:09028232227" className="hover:text-primary transition-colors">
                    09028232227
                  </a>
                </li>
                <li>
                  <a href="mailto:Folarinfarida09@gmail.com" className="hover:text-primary transition-colors">
                    Folarinfarida09@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center">
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              © {currentYear} TEMMY Luxe Nails. Made with <Heart className="w-4 h-4 text-primary fill-primary" /> for beautiful nails
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
