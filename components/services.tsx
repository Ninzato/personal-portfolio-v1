import { Badge } from "@/components/ui/badge";
import { portfolioContent } from "@/content/portfolio";
import { IconLayoutDashboard, IconReceipt, IconCpu } from "@tabler/icons-react";

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case "LayoutDashboard":
      return <IconLayoutDashboard className="h-6 w-6 text-foreground" aria-hidden="true" />;
    case "Receipt":
      return <IconReceipt className="h-6 w-6 text-foreground" aria-hidden="true" />;
    case "Cpu":
      return <IconCpu className="h-6 w-6 text-foreground" aria-hidden="true" />;
    default:
      return <IconLayoutDashboard className="h-6 w-6 text-foreground" aria-hidden="true" />;
  }
};

const Services = () => {
  return (
    <section id="services" className="relative py-20 px-6">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Practical Software Solutions
          </h2>
          <p className="text-muted-foreground mt-3 text-base sm:text-lg max-w-xl mx-auto">
            Custom web development designed to clarify business workflows, reduce manual overhead, and improve operational reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioContent.services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col p-6 rounded-xl border border-border bg-card/50 hover:border-accent-green-border/60 transition-colors"
            >
              <div className="p-3 rounded-lg bg-accent-green-subtle/40 border border-accent-green-border/30 w-fit mb-4">
                {getServiceIcon(service.iconName)}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
