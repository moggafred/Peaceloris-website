import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import groceriesImg from "@/assets/groceries.jpg";
import householdImg from "@/assets/household.jpg";
import eggsImg from "@/assets/eggs.jpg";
import personalCareImg from "@/assets/personal-care.jpg";

const products = [
  {
    category: "Fresh Groceries",
    description: "Fresh fruits, vegetables, grains, and cooking essentials to keep your kitchen stocked with quality ingredients.",
    items: ["Fresh Vegetables", "Fruits", "Rice & Grains", "Cooking Oil", "Spices & Seasonings", "Flour & Baking Items"],
    image: groceriesImg,
  },
  {
    category: "Household Supplies",
    description: "Keep your home clean and organized with our range of quality household and cleaning products.",
    items: ["Cleaning Detergents", "Soap & Sanitizers", "Brooms & Brushes", "Buckets & Basins", "Air Fresheners", "Garbage Bags"],
    image: householdImg,
  },
  {
    category: "Farm Fresh Eggs",
    description: "Quality eggs sourced from local farms, perfect for your daily nutritional needs.",
    items: ["Tray of Eggs (30 pcs)", "Half Tray (15 pcs)", "Single Eggs Available", "Bulk Orders Welcome"],
    image: eggsImg,
  },
  {
    category: "Personal Care",
    description: "Everything you need for personal hygiene and grooming at affordable prices.",
    items: ["Soap & Body Wash", "Shampoo & Conditioner", "Toothpaste & Brushes", "Lotions & Creams", "Deodorants", "Sanitary Products"],
    image: personalCareImg,
  },
];

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Products</span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                Everything You Need, Every Day
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From fresh groceries to household essentials, we stock a wide variety of quality products to meet all your daily needs.
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="space-y-16">
              {products.map((product, index) => (
                <div
                  key={index}
                  className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <img
                      src={product.image}
                      alt={product.category}
                      className="w-full h-80 object-cover rounded-2xl shadow-card"
                    />
                  </div>
                  <div className={index % 2 === 1 ? "md:order-1" : ""}>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                      {product.category}
                    </h2>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {product.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {product.items.map((item, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <a href="tel:+256777336176">
                      <Button variant="hero">
                        <Phone className="w-4 h-4" />
                        Inquire Now
                      </Button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Can't Find What You Need?
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Give us a call or visit our store. We're happy to help you find exactly what you're looking for!
            </p>
            <a href="tel:+256777336176">
              <Button size="xl" className="bg-background text-foreground hover:bg-background/90">
                <Phone className="w-5 h-5" />
                Call Us: +256 777 336176
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Products;
