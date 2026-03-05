import { BadgeCheck, Wallet, MapPin } from "lucide-react";

const trustBadges = [
  {
    icon: Wallet,
    title: "Affordable Prices",
    description: "Quality products at competitive prices for every budget",
  },
  {
    icon: BadgeCheck,
    title: "Quality Products",
    description: "Fresh groceries and trusted household brands",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description: "Easy to find on Magni Road, Mission Road, Adjumani",
  },
];

const TrustBadges = () => {
  return (
    <section className="py-12 md:py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-background rounded-xl shadow-soft animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <badge.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground mb-1">{badge.title}</h3>
                <p className="text-muted-foreground text-sm">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
