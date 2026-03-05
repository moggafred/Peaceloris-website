import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Users, Target, Heart } from "lucide-react";
import heroImage from "@/assets/hero-store.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                Your Trusted Neighborhood Store
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Peaceloris Business Venture has been proudly serving the Adjumani community with quality groceries and household essentials at affordable prices.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img
                  src={heroImage}
                  alt="Inside Peaceloris Business Venture"
                  className="rounded-2xl shadow-card w-full"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-2xl -z-10" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Our Story
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Located in the heart of Adjumani on Magni Road, Peaceloris Business Venture is more than just a grocery store – we're a trusted part of the community.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Our well-organized store offers everything from fresh groceries and farm eggs to household supplies and personal care products. We take pride in keeping our shelves well-stocked with quality items that our customers need every day.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe in building lasting relationships with our customers by providing reliable service, competitive prices, and a welcoming shopping experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Our Values
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-2xl shadow-soft text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Community First</h3>
                <p className="text-muted-foreground">
                  We're dedicated to serving our local Adjumani community with care and respect.
                </p>
              </div>
              <div className="bg-background p-8 rounded-2xl shadow-soft text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Quality Products</h3>
                <p className="text-muted-foreground">
                  We carefully select products to ensure freshness and quality for our customers.
                </p>
              </div>
              <div className="bg-background p-8 rounded-2xl shadow-soft text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Affordable Prices</h3>
                <p className="text-muted-foreground">
                  Everyone deserves access to quality products at prices that fit their budget.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;
