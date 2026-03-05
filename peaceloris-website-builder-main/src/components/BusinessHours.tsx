import { Clock, Sun, Moon } from "lucide-react";

const hours = [
  { day: "Monday - Friday", time: "7:00 AM - 8:00 PM", isOpen: true },
  { day: "Saturday", time: "7:00 AM - 9:00 PM", isOpen: true },
  { day: "Sunday", time: "8:00 AM - 6:00 PM", isOpen: true },
];

const BusinessHours = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Store Hours
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            When We're Open
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Visit us during our convenient hours. We're here to serve you!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-muted rounded-2xl p-8 shadow-elegant">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Business Hours</h3>
            </div>

            <div className="space-y-4">
              {hours.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-background rounded-xl animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3">
                    {item.day.includes("Sunday") ? (
                      <Moon className="w-5 h-5 text-accent" />
                    ) : (
                      <Sun className="w-5 h-5 text-primary" />
                    )}
                    <span className="font-medium text-foreground">{item.day}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{item.time}</span>
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-secondary/10 rounded-xl text-center">
              <p className="text-secondary font-medium">
                ✓ Open 7 Days a Week for Your Convenience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessHours;
