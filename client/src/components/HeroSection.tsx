import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroWatchImage from "@assets/generated_images/luxury_rose_gold_watch_hero.png";

export default function HeroSection() {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      id="hero"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card/50" />
      
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center md:text-left">
          <div className="space-y-4">
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl tracking-wide text-foreground leading-tight">
              Timeless
              <br />
              <span className="text-primary">Elegance</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Discover the pinnacle of Swiss watchmaking. Each timepiece is a masterwork of precision, crafted for those who appreciate the finest things in life.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button 
              size="lg"
              className="group px-8 text-base tracking-wider uppercase"
              data-testid="button-explore-collections"
            >
              Explore Collections
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="px-8 text-base tracking-wider uppercase"
              data-testid="button-book-appointment"
            >
              Book an Appointment
            </Button>
          </div>

          <div className="flex gap-12 justify-center md:justify-start pt-8 border-t border-border/30">
            <div>
              <div className="font-serif text-3xl md:text-4xl text-primary">150+</div>
              <div className="text-sm text-muted-foreground tracking-wider uppercase">Years of Excellence</div>
            </div>
            <div>
              <div className="font-serif text-3xl md:text-4xl text-primary">500+</div>
              <div className="text-sm text-muted-foreground tracking-wider uppercase">Master Craftsmen</div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent rounded-full blur-3xl" />
            <div className="relative">
              <img
                src={heroWatchImage}
                alt="Luxury Swiss Timepiece"
                className="w-full h-auto object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105"
                data-testid="img-hero-watch"
              />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
