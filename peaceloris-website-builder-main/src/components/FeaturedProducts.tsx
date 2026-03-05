import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
import groceriesImg from "@/assets/groceries.jpg";
import householdImg from "@/assets/household.jpg";
import eggsImg from "@/assets/eggs.jpg";
import personalCareImg from "@/assets/personal-care.jpg";

const featuredProducts = [
  {
    image: groceriesImg,
    name: "Fresh Groceries",
    description: "Vegetables, fruits, rice, beans & more",
    category: "Daily Essentials",
  },
  {
    image: eggsImg,
    name: "Farm Fresh Eggs",
    description: "Quality eggs for your family",
    category: "Farm Products",
  },
  {
    image: householdImg,
    name: "Household Items",
    description: "Cleaning supplies & home essentials",
    category: "Home Care",
  },
  {
    image: personalCareImg,
    name: "Personal Care",
    description: "Soaps, lotions & hygiene products",
    category: "Beauty & Care",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Our Products
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Featured Categories
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Explore our wide range of quality products at affordable prices.
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline" className="group">
              View All Products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-soft hover:shadow-elegant transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-semibold rounded-full">
                  {product.category}
                </span>
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <Link to="/products">
                    <Button size="sm" className="w-full">
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-muted-foreground text-sm">{product.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
