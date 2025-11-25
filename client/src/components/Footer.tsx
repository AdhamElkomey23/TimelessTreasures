import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Twitter } from "lucide-react";

const footerLinks = {
  collections: ["Heritage", "Sport", "Elegance", "Complications", "Limited Editions"],
  services: ["Private Viewing", "Watchmaking Services", "Authentication", "Trade-In Program"],
  about: ["Our Story", "Craftsmanship", "Sustainability", "Careers", "Press"],
  support: ["Contact Us", "FAQ", "Shipping", "Returns", "Warranty"],
};

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h3 className="font-serif text-3xl mb-4 text-foreground">CHRONOS</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Crafting timeless masterpieces since 1875. Where heritage meets innovation.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-card border border-card-border flex items-center justify-center hover-elevate active-elevate-2 transition-colors"
                aria-label="Instagram"
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5 text-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-card border border-card-border flex items-center justify-center hover-elevate active-elevate-2 transition-colors"
                aria-label="Facebook"
                data-testid="link-facebook"
              >
                <Facebook className="w-5 h-5 text-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-card border border-card-border flex items-center justify-center hover-elevate active-elevate-2 transition-colors"
                aria-label="Twitter"
                data-testid="link-twitter"
              >
                <Twitter className="w-5 h-5 text-foreground" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm tracking-widest uppercase mb-4 text-foreground">Collections</h4>
            <ul className="space-y-2">
              {footerLinks.collections.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm tracking-widest uppercase mb-4 text-foreground">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm tracking-widest uppercase mb-4 text-foreground">About</h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm tracking-widest uppercase mb-4 text-foreground">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-12 mb-12">
          <h4 className="font-medium text-sm tracking-widest uppercase mb-4 text-foreground">
            Stay Connected
          </h4>
          <p className="text-muted-foreground mb-4">
            Subscribe to receive exclusive updates, new collection launches, and horological insights
          </p>
          <div className="flex gap-2 max-w-md">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-background border-input"
              data-testid="input-newsletter-email"
            />
            <Button
              className="px-8 tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-subscribe"
            >
              Subscribe
            </Button>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 CHRONOS. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
