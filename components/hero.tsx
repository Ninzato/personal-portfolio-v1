import AnimatedGridPattern from "@/components/ui/animated-grid-pattern";
import { AvailabilityBadge } from "@/components/ui/availability-badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { portfolioContent, getWhatsAppUrl } from "@/content/portfolio";
import { IconArrowDown, IconBrandWhatsapp } from "@tabler/icons-react";

const Hero = () => {
  const { hero } = portfolioContent;

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
    >
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.08}
        duration={3}
        className={cn(
          "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
          "inset-x-0 h-full skew-y-12"
        )}
      />

      <div className="relative z-[1] text-center max-w-screen-md mx-auto">
        {/* Eyebrow - Availability Badge */}
        <AvailabilityBadge />

        {/* Main Heading */}
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground !leading-[1.15]">
          {hero.heading}
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {hero.supportingCopy}
        </p>

        {/* Identity Line */}
        <p className="mt-4 text-sm sm:text-base text-muted-foreground/80 font-medium max-w-xl mx-auto">
          {hero.identityLine}
        </p>

        {/* Primary & Secondary Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="rounded-full text-base w-full sm:w-auto px-8 cursor-pointer"
            asChild
          >
            <a href="#work">
              View selected work
              <IconArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full text-base w-full sm:w-auto px-8 border-accent-green-border hover:bg-accent-green-subtle/40 text-foreground cursor-pointer"
            asChild
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconBrandWhatsapp className="mr-2 h-5 w-5 text-accent-green" aria-hidden="true" />
              Discuss a project
            </a>
          </Button>
        </div>

        {/* Capabilities Row */}
        <div className="mt-12 pt-8 border-t border-border/40 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Core focus:</span>
          {hero.capabilities.map((capability, index) => (
            <span key={capability} className="flex items-center gap-6">
              <span>{capability}</span>
              {index < hero.capabilities.length - 1 && (
                <span className="text-border">•</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
