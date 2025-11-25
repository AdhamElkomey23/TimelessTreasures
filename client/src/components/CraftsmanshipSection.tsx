import { Button } from "@/components/ui/button";
import { Award, Users, Calendar } from "lucide-react";
import watchmakerImage from "@assets/generated_images/watchmaker_craftsmanship_scene.png";

const statistics = [
  { icon: Calendar, label: "Years of Heritage", value: "Since 1875" },
  { icon: Users, label: "Master Watchmakers", value: "42" },
  { icon: Award, label: "Complications Mastered", value: "180+" },
];

export default function CraftsmanshipSection() {
  return (
    <section className="py-32 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-md -z-10 blur-3xl" />
            <img
              src={watchmakerImage}
              alt="Master Watchmaker at Work"
              className="w-full rounded-md shadow-2xl"
              data-testid="img-craftsmanship"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-6 text-foreground" data-testid="text-craftsmanship-title">
              The Art of Haute Horlogerie
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Every CHRONOS timepiece is a testament to centuries of Swiss watchmaking tradition. 
              Our master artisans dedicate thousands of hours to perfecting each movement, 
              ensuring that every component meets the highest standards of precision engineering.
            </p>

            <div className="grid grid-cols-1 gap-6 mb-12">
              {statistics.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-md bg-background/50 border border-border"
                    data-testid={`stat-${index}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</p>
                      <p className="text-xl font-medium text-foreground">{stat.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button
              size="lg"
              variant="outline"
              className="px-8 tracking-widest uppercase border-primary/30 hover:border-primary/60 hover:bg-primary/10"
              data-testid="button-discover-story"
            >
              Discover Our Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
