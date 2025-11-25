import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarCheck, MessageSquare, Award } from "lucide-react";

const services = [
  {
    icon: CalendarCheck,
    title: "Private Viewing",
    description: "Schedule an exclusive appointment at our boutique to experience our collections firsthand",
  },
  {
    icon: MessageSquare,
    title: "Expert Consultation",
    description: "Connect with our horological specialists for personalized guidance and recommendations",
  },
  {
    icon: Award,
    title: "Authentication & Valuation",
    description: "Professional certification and appraisal services for your timepiece collection",
  },
];

export default function DigitalConcierge() {
  return (
    <section className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-4 text-foreground" data-testid="text-concierge-title">
            Personalized Service
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Experience white-glove service tailored to your horological journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-8 bg-card border-card-border hover-elevate text-center"
                data-testid={`card-service-${index}`}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-medium text-xl mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="px-12 py-6 text-base tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="button-schedule-appointment"
          >
            Schedule Your Appointment
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Available Monday - Saturday, 10:00 AM - 6:00 PM EST
          </p>
        </div>
      </div>
    </section>
  );
}
