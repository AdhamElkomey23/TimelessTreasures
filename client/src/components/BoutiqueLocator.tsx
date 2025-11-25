import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Phone, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Boutique } from "@shared/schema";
import boutiqueImage from "@assets/generated_images/luxury_boutique_interior.png";

export default function BoutiqueLocator() {
  const { data: boutiques, isLoading, error } = useQuery<Boutique[]>({
    queryKey: ["/api/boutiques"],
  });

  return (
    <section className="py-32 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-4 text-foreground" data-testid="text-boutique-title">
            Visit Our Boutiques
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Experience the world of CHRONOS at our exclusive locations
          </p>
        </div>

        {error && (
          <div className="text-center text-muted-foreground py-12">
            Unable to load boutique locations. Please try again later.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {isLoading ? (
            Array.from({ length: 2 }).map((_, index) => (
              <Card key={index} className="overflow-hidden border-card-border bg-background">
                <div className="p-8 space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-24" />
                  <div className="space-y-3">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-2/3" />
                    <Skeleton className="h-6 w-1/2" />
                  </div>
                  <Skeleton className="h-12 w-full" />
                </div>
              </Card>
            ))
          ) : (
            boutiques?.map((boutique) => (
              <Card
                key={boutique.id}
                className="overflow-hidden border-card-border bg-background hover-elevate"
                data-testid={`card-boutique-${boutique.id}`}
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-2xl mb-2 text-foreground">{boutique.name}</h3>
                      {boutique.isFlagship && (
                        <span className="inline-block px-3 py-1 text-xs tracking-widest uppercase bg-primary/10 text-primary rounded-full">
                          Flagship Store
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-foreground">{boutique.address}</p>
                        <p className="text-muted-foreground">{boutique.city}, {boutique.state}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <p className="text-foreground">{boutique.phone}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      <p className="text-foreground">{boutique.hours}</p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full tracking-widest uppercase border-primary/30 hover:border-primary/60 hover:bg-primary/10"
                    data-testid={`button-book-appointment-${boutique.id}`}
                  >
                    Book Appointment
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>

        <div className="relative rounded-md overflow-hidden">
          <img
            src={boutiqueImage}
            alt="Luxury Boutique Interior"
            className="w-full h-80 object-cover"
            data-testid="img-boutique-interior"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
            <div className="text-white">
              <h3 className="font-serif text-3xl mb-2">Experience Luxury in Person</h3>
              <p className="text-white/80 mb-4">Visit our flagship boutique for the complete CHRONOS experience</p>
              <Button
                size="lg"
                className="px-8 tracking-widest uppercase bg-white text-black hover:bg-white/90"
                data-testid="button-find-boutique"
              >
                Find Your Nearest Boutique
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
