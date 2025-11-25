import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import type { WatchCollection } from "@shared/schema";
import blueChronoImage from "@assets/generated_images/blue_chronograph_collection_piece.png";
import skeletonImage from "@assets/generated_images/skeleton_tourbillon_collection_piece.png";
import dressWatchImage from "@assets/generated_images/classic_dress_watch_collection.png";

const imageMap: Record<string, string> = {
  "/generated_images/blue_chronograph_collection_piece.png": blueChronoImage,
  "/generated_images/skeleton_tourbillon_collection_piece.png": skeletonImage,
  "/generated_images/classic_dress_watch_collection.png": dressWatchImage,
};

export default function FeaturedCollections() {
  const { data: collections, isLoading, error } = useQuery<WatchCollection[]>({
    queryKey: ["/api/collections"],
  });

  return (
    <section className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-4 text-foreground" data-testid="text-collections-title">
            Featured Collections
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Discover our curated selection of exceptional timepieces, each representing decades of mastery
          </p>
        </div>

        {error && (
          <div className="text-center text-muted-foreground py-12">
            Unable to load collections. Please try again later.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="overflow-hidden border-card-border bg-card">
                <div className="aspect-[3/4]">
                  <Skeleton className="w-full h-full" />
                </div>
              </Card>
            ))
          ) : (
            collections?.map((item, index) => (
              <Card
                key={item.id}
                className="group overflow-hidden border-card-border bg-card hover-elevate active-elevate-2 cursor-pointer transition-all duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`card-collection-${item.id}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={imageMap[item.imageUrl] || item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    data-testid={`img-collection-${item.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <div className="text-white">
                      <Badge variant="outline" className="mb-3 border-white/30 text-white backdrop-blur-sm bg-white/10">
                        {item.keyFeature}
                      </Badge>
                      <p className="text-sm tracking-widest uppercase opacity-80">{item.category}</p>
                      <h3 className="font-serif text-2xl mt-1">{item.name}</h3>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
