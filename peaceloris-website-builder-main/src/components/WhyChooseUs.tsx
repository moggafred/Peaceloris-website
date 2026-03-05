import { Heart, Users, Truck, ShieldCheck, Star, Leaf } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Community Focused",
    description: "Proudly serving Adjumani families with care and dedication since day one.",
  },
  {
    icon: Users,
    title: "Friendly Service",
    description: "Our staff treats every customer like family with warm, welcoming service.",
  },
  {
    icon: Leaf,
    title: "Fresh Products",
    description: "Daily restocked shelves ensure you always get the freshest items.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Brands",
    description: "We stock only reputable, quality brands you know and trust.",
  },
  {
    icon: Star,
    title: "Best Selection",
    description: "Wide variety of groceries, household items, and daily essentials.",
  },
  {
    icon: Truck,
    title: "Easy Access",
    description: "Conveniently located on Magni Road with easy parking access.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Why Peaceloris?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Customers Choose Us
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover what makes Peaceloris Business Venture the preferred choice for families in Adjumani.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-background rounded-2xl shadow-soft hover:shadow-elegant transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
