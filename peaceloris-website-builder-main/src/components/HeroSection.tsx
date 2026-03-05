import { Button } from "@/components/ui/button";
import { Phone, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-store.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Peaceloris Business Venture Store Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-6 animate-fade-up">
            Welcome to Adjumani's Trusted Grocery Store
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-6 animate-fade-up" style={{ animationDelay: "100ms" }}>
            Quality Groceries &<br />
            <span className="text-primary">Household Essentials</span>
          </h1>

          <p className="text-lg md:text-xl text-background/80 mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: "200ms" }}>
            Your one-stop shop for fresh groceries, household supplies, and daily essentials. Serving the Adjumani community with affordable prices and friendly service.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up" style={{ animationDelay: "300ms" }}>
            <a href="tel:+256777336176">
              <Button variant="hero" size="xl">
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=9QHJ%2B9V+Adjumani"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="xl" className="border-background/30 text-background hover:bg-background hover:text-foreground">
                <MapPin className="w-5 h-5" />
                Get Directions
              </Button>
            </a>
          </div>

          {/* Quick Info */}
          <div className="flex flex-wrap gap-6 text-background/70 text-sm animate-fade-up" style={{ animationDelay: "400ms" }}>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Magni Road, Mission Road, Adjumani</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>+256 777 336176</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowRight className="w-6 h-6 text-background/50 rotate-90" />
      </div>
    </section>
  );
};

export default HeroSection;
