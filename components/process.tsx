import { Badge } from "@/components/ui/badge";
import { portfolioContent } from "@/content/portfolio";
import { IconCheck, IconServer, IconMessageCheck } from "@tabler/icons-react";

const Process = () => {
  const { process } = portfolioContent;

  return (
    <section id="process" className="relative py-20 px-6 border-t border-border/40">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Process
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {process.heading}
          </h2>
          <p className="text-muted-foreground mt-3 text-base sm:text-lg max-w-xl mx-auto">
            {process.subheading}
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {process.stages.map((stage) => (
            <div
              key={stage.step}
              className="p-6 rounded-xl border border-border bg-card/40 relative overflow-hidden"
            >
              <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-muted text-muted-foreground mb-3 inline-block">
                Stage {stage.step}
              </span>
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {stage.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {stage.description}
              </p>
            </div>
          ))}
        </div>

        {/* Flexible Inputs & Infrastructure Notes */}
        <div className="p-6 rounded-xl border border-border/80 bg-muted/30 space-y-4">
          <div className="flex items-start gap-3">
            <IconMessageCheck className="h-5 w-5 text-accent-green flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-foreground">Flexible Entry Points</h4>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                {process.inputFlexibility}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-border/40 pt-4">
            <IconServer className="h-5 w-5 text-accent-green flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-foreground">Deployment & Hosting</h4>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                {process.hostingNote}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-border/40 pt-4">
            <IconCheck className="h-5 w-5 text-accent-green flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-foreground">Post-Launch Maintenance</h4>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                {process.maintenanceNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
