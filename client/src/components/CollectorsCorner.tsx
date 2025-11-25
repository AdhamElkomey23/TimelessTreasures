import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Quote } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { LimitedEdition } from "@shared/schema";
import limitedEditionImage from "@assets/generated_images/limited_edition_collector_watch.png";

const imageMap: Record<string, string> = {
  "/generated_images/limited_edition_collector_watch.png": limitedEditionImage,
};

export default function CollectorsCorner() {
  const { data: editions, isLoading, error } = useQuery<LimitedEdition[]>({
    queryKey: ["/api/limited-editions"],
  });

  const edition = editions?.[0];

  return (
    <section className="py-32 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-4 text-foreground" data-testid="text-collectors-title">
            Collector's Corner
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Exclusive timepieces for the discerning collector
          </p>
        </div>

        {error && (
          <div className="text-center text-muted-foreground py-12">
            Unable to load limited editions. Please try again later.
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Skeleton className="aspect-[3/4] rounded-md" />
            <div className="space-y-6">
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-32 w-full" />
              <div className="flex gap-4">
                <Skeleton className="h-12 flex-1" />
                <Skeleton className="h-12 flex-1" />
              </div>
            </div>
          </div>
        ) : edition ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-md blur-3xl -z-10" />
              <div className="relative">
                <Badge className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground border-0 px-4 py-2">
                  Limited Edition
                </Badge>
                <img
                  src={imageMap[edition.imageUrl] || edition.imageUrl}
                  alt={edition.name}
                  className="w-full rounded-md shadow-2xl"
                  data-testid="img-limited-edition"
                />
              </div>
            </div>

            <div>
              <div className="mb-8">
                <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                  Edition {edition.editionNumber}
                </Badge>
                <h3 className="font-serif text-3xl md:text-4xl mb-4 text-foreground" data-testid="text-limited-edition-name">
                  {edition.name}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  {edition.description}
                </p>
              </div>

              <div className="bg-background/50 border-l-4 border-primary p-6 rounded-md mb-8">
                <Quote className="w-8 h-8 text-primary mb-4" />
                <p className="text-foreground italic mb-4 leading-relaxed">
                  "{edition.curatorNote}"
                </p>
                <p className="text-sm text-muted-foreground tracking-wide">
                  — Jean-Pierre Laurent, Master Curator
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="flex-1 px-8 tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="button-book-viewing"
                >
                  Book Private Viewing
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="flex-1 px-8 tracking-widest uppercase border-primary/30 hover:border-primary/60 hover:bg-primary/10"
                  data-testid="button-view-collection"
                >
                  View Full Collection
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
