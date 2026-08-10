import { Badge } from "@/components/ui/badge";
import { portfolioContent } from "@/content/portfolio";
import { IconBuilding, IconCalendar, IconCheck } from "@tabler/icons-react";

const Experience = () => {
  return (
    <section id="experience" className="relative py-20 px-6 border-t border-border/40">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Experience
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Professional Experience
          </h2>
          <p className="text-muted-foreground mt-3 text-base sm:text-lg max-w-xl mx-auto">
            Engineering contributions in hospital operations, clinical platforms, and complex web applications.
          </p>
        </div>

        <div className="space-y-8">
          {portfolioContent.experience.map((item, index) => (
            <article
              key={index}
              className="p-6 sm:p-8 rounded-xl border border-border bg-card space-y-6"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-accent-green-subtle/50 border border-accent-green-border/30 flex items-center justify-center flex-shrink-0 text-accent-green">
                    <IconBuilding className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{item.company}</h3>
                    <p className="text-sm font-medium text-muted-foreground">{item.title}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground font-mono bg-muted/50 px-3 py-1.5 rounded-full w-fit">
                  <IconCalendar className="size-4" aria-hidden="true" />
                  <span>{item.period}</span>
                </div>
              </div>

              {/* Overview */}
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {item.overview}
              </p>

              {/* Contribution Groups */}
              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Key Systems & Contributions
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {item.contributionGroups.map((group) => (
                    <div
                      key={group.heading}
                      className="p-4 rounded-lg bg-muted/30 border border-border/50 space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <IconCheck className="size-4 text-accent-green flex-shrink-0" aria-hidden="true" />
                        <h5 className="text-sm font-semibold text-foreground">
                          {group.heading}
                        </h5>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground pl-6 leading-relaxed">
                        {group.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted-foreground mr-2">Technologies:</span>
                {item.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" className="rounded-full text-xs font-mono">
                    {tech}
                  </Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
