import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import heroImage from "@/assets/hero-store.jpg";
import groceriesImg from "@/assets/groceries.jpg";
import householdImg from "@/assets/household.jpg";
import eggsImg from "@/assets/eggs.jpg";
import personalCareImg from "@/assets/personal-care.jpg";

const galleryImages = [
  {
    src: heroImage,
    alt: "Peaceloris Store Interior - Well organized shelves with products",
    caption: "Our Well-Stocked Store",
  },
  {
    src: groceriesImg,
    alt: "Fresh vegetables and fruits at Peaceloris",
    caption: "Fresh Groceries Section",
  },
  {
    src: householdImg,
    alt: "Household supplies and cleaning products",
    caption: "Household Supplies",
  },
  {
    src: eggsImg,
    alt: "Farm fresh eggs in baskets",
    caption: "Farm Fresh Eggs",
  },
  {
    src: personalCareImg,
    alt: "Personal care and toiletry products",
    caption: "Personal Care Products",
  },
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Gallery</span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                Take a Look Inside
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Explore our well-organized store and see the quality products we offer to the Adjumani community.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-2xl shadow-card animate-fade-up ${
                    index === 0 ? "md:col-span-2 md:row-span-2" : ""
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                      index === 0 ? "h-full min-h-[400px]" : "h-64 lg:h-72"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-background font-bold text-lg">{image.caption}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visit CTA */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              See It For Yourself
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Photos can only show so much. Visit our store on Magni Road, Mission Road, Adjumani to experience our friendly service in person.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=9QHJ%2B9V+Adjumani"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              Get Directions on Google Maps →
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Gallery;
