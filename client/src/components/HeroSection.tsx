import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroWatchImage from "@assets/generated_images/luxury_rose_gold_watch_hero.png";

export default function HeroSection() {
  const [rotateY, setRotateY] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const percentX = (e.clientX - centerX) / centerX;
      const percentY = (e.clientY - centerY) / centerY;
      setMouseX(percentX * 15);
      setMouseY(percentY * -10);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotateY((prev) => (prev + 0.3) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-card">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <div 
          className="mb-12 transition-transform duration-700 ease-out"
          style={{
            transform: `perspective(1000px) rotateY(${rotateY}deg) rotateX(${mouseY}deg) rotateZ(${mouseX * 0.5}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div 
              className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl"
              style={{ transform: "translateZ(-50px)" }}
            />
            <img
              src={heroWatchImage}
              alt="Luxury Timepiece"
              className="w-full h-full object-contain drop-shadow-2xl"
              style={{ 
                transform: "translateZ(50px)",
                filter: "drop-shadow(0 25px 50px rgba(0,0,0,0.5))"
              }}
              data-testid="img-hero-watch"
            />
          </div>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl tracking-wide mb-4 text-foreground">
          CHRONOS
        </h1>
        <p className="font-sans text-lg md:text-xl tracking-widest text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          Where Timeless Craftsmanship Meets Modern Precision
        </p>

        <Button 
          size="lg"
          variant="outline"
          className="group px-8 py-6 text-base tracking-widest uppercase backdrop-blur-sm bg-background/10 border-2 border-primary/30 hover:border-primary/60 hover:bg-primary/10 transition-all duration-500"
          data-testid="button-explore-collections"
        >
          Explore Collections
          <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
        </Button>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" data-testid="icon-scroll-indicator" />
      </div>
    </section>
  );
}
