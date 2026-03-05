import { Card, CardContent } from "@/components/ui/card";
import groceriesImg from "@/assets/groceries.jpg";
import householdImg from "@/assets/household.jpg";
import eggsImg from "@/assets/eggs.jpg";
import personalCareImg from "@/assets/personal-care.jpg";

const categories = [
  {
    title: "Fresh Groceries",
    description: "Fruits, vegetables, and daily essentials",
    image: groceriesImg,
  },
  {
    title: "Household Supplies",
    description: "Cleaning products and home essentials",
    image: householdImg,
  },
  {
    title: "Farm Fresh Eggs",
    description: "Quality eggs from local farms",
    image: eggsImg,
  },
  {
    title: "Personal Care",
    description: "Toiletries and personal hygiene products",
    image: personalCareImg,
  },
];

const ProductCategories = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Products</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            What We Offer
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From fresh groceries to household essentials, we have everything you need for your daily life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group overflow-hidden cursor-pointer animate-fade-up border-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-background">
                  <h3 className="font-bold text-lg">{category.title}</h3>
                  <p className="text-sm text-background/80">{category.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
