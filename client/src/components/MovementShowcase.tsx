import { Card } from "@/components/ui/card";
import { Gem, Gauge, Timer, Cog } from "lucide-react";
import movementImage from "@assets/generated_images/watch_movement_macro_detail.png";

const features = [
  {
    icon: Cog,
    title: "Swiss Automatic",
    description: "In-house caliber with 72-hour power reserve",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description: "904L stainless steel and sapphire crystal",
  },
  {
    icon: Gauge,
    title: "Precision Tested",
    description: "COSC certified chronometer accuracy",
  },
  {
    icon: Timer,
    title: "Complications",
    description: "Multiple functions in perfect harmony",
  },
];

export default function MovementShowcase() {
  return (
    <section className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-4 text-foreground" data-testid="text-movement-title">
            Engineered to Perfection
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            The beating heart of every timepiece reveals our unwavering commitment to mechanical excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-md blur-3xl" />
            <img
              src={movementImage}
              alt="Watch Movement Detail"
              className="w-full rounded-md shadow-2xl"
              data-testid="img-movement-detail"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 bg-card border-card-border hover-elevate"
                  data-testid={`card-feature-${index}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-medium text-lg mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="bg-muted/30 rounded-md p-8 border border-border">
          <h3 className="font-serif text-2xl mb-4 text-foreground">Technical Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-muted-foreground mb-1">Movement</p>
              <p className="text-foreground font-medium">Automatic, Self-Winding</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Caliber</p>
              <p className="text-foreground font-medium">CH-4810 In-House</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Jewels</p>
              <p className="text-foreground font-medium">31 Ruby Bearings</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Frequency</p>
              <p className="text-foreground font-medium">28,800 vph (4 Hz)</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Power Reserve</p>
              <p className="text-foreground font-medium">72 Hours</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Water Resistance</p>
              <p className="text-foreground font-medium">100 Meters</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
