import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { portfolioContent } from "@/content/portfolio";
import type { Project } from "@/content/portfolio";
import { IconExternalLink, IconLock, IconCheck, IconLayout } from "@tabler/icons-react";
import Image from "next/image";

const ProjectCard = ({ project }: { project: Project }) => {
  const isKomo = project.id === "komo-pos";

  return (
    <article
      id={project.id}
      className="flex flex-col rounded-xl border border-border bg-card overflow-hidden transition-all hover:border-border/80"
    >
      {/* Image or Aspect-Ratio Placeholder */}
      <div className="relative w-full aspect-[16/10] bg-muted/60 border-b border-border/60 overflow-hidden flex flex-col justify-center items-center p-6 select-none">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt || project.title}
            className="object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
            fill
            sizes="(max-width: 768px) 100vw, 768px"
          />
        ) : (
          /* Polished, intentional interface preview placeholder for Komo POS */
          <div className="w-full h-full rounded-lg border border-border/80 bg-background/80 shadow-sm flex flex-col overflow-hidden">
            {/* Mock App Header */}
            <div className="h-9 bg-muted/50 border-b border-border/60 px-3 sm:px-4 flex items-center justify-between min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
                  <div className="size-2.5 sm:size-3 rounded-full bg-red-400/60" />
                  <div className="size-2.5 sm:size-3 rounded-full bg-yellow-400/60" />
                  <div className="size-2.5 sm:size-3 rounded-full bg-green-400/60" />
                </div>
                <span className="ml-1 sm:ml-2 text-[11px] sm:text-xs font-mono text-muted-foreground font-medium truncate">
                  Komo POS — Branch Interface
                </span>
              </div>
              <Badge variant="outline" className="text-[10px] px-2 py-0 h-5 font-mono flex-shrink-0 hidden sm:inline-flex">
                Cashier Active
              </Badge>
            </div>
            {/* Mock App Wireframe Layout */}
            <div className="flex-1 p-3 sm:p-4 flex gap-4 items-center justify-center text-center bg-card/30">
              <div className="max-w-xs space-y-1.5 sm:space-y-2">
                <div className="p-2.5 sm:p-3 rounded-full bg-accent-green-subtle/40 border border-accent-green-border/30 w-fit mx-auto text-accent-green">
                  <IconLayout className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-foreground">
                  Komo POS interface preview
                </p>
                <p className="text-[11px] sm:text-xs text-muted-foreground leading-normal">
                  Multi-branch café operational interface screenshot placeholder
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 space-y-6">
        {/* Header Title & Role */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-accent-green tracking-wider uppercase">
              {project.category}
            </span>
            <h3 className="text-2xl font-bold text-foreground mt-1">
              {project.title}
            </h3>
          </div>
          <Badge variant="secondary" className="rounded-full text-xs font-medium px-3 py-1">
            Role: {project.role}
          </Badge>
        </div>

        {/* Overview */}
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          {project.overview}
        </p>

        {/* Client Context & Pilot details for Komo */}
        {isKomo && project.clientContext && (
          <div className="p-4 rounded-lg bg-muted/40 border border-border/50 text-xs sm:text-sm text-muted-foreground space-y-2">
            <p><strong className="text-foreground">Operational Context:</strong> {project.clientContext}</p>
            {project.branchPilot && (
              <p><strong className="text-foreground">Branch Pilot:</strong> {project.branchPilot}</p>
            )}
          </div>
        )}

        {/* Required Transparency / Disclaimers */}
        {project.transparencyNote && (
          <div className="p-4 rounded-lg bg-accent-green-subtle/20 border border-accent-green-border/30 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground block mb-1">Architecture & Scope:</span>
            {project.transparencyNote}
          </div>
        )}

        {project.requiredContext && (
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground block mb-1">Product Ownership Context:</span>
            {project.requiredContext}
          </div>
        )}

        {/* Primary Challenge & Outcome for Komo */}
        {isKomo && project.primaryChallenge && (
          <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
            <p><strong className="text-foreground">Primary Challenge:</strong> {project.primaryChallenge}</p>
            {project.outcome && (
              <p><strong className="text-foreground">Outcome:</strong> {project.outcome}</p>
            )}
          </div>
        )}

        {/* Key Highlights */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Key Modules & Highlights
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2 text-muted-foreground">
                <IconCheck className="h-4 w-4 text-accent-green flex-shrink-0" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="outline" className="rounded-full text-xs font-mono">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="pt-4 flex items-center gap-4 mt-auto border-t border-border/40">
          {project.isPrivateCode && (
            <Badge variant="outline" className="rounded-full py-1.5 px-4 text-xs font-medium gap-1.5 text-muted-foreground">
              <IconLock className="h-3.5 w-3.5" aria-hidden="true" />
              {project.privateCodeLabel || "Private source code"}
            </Badge>
          )}

          {project.liveUrl && (
            <Button
              variant="default"
              size="sm"
              className="rounded-full text-xs font-medium cursor-pointer"
              asChild
            >
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <IconExternalLink className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                {project.liveUrlLabel || "Visit Live Product"}
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  return (
    <section id="work" className="relative py-20 px-6 border-t border-border/40">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Selected Work
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Featured Projects
          </h2>
          <p className="text-muted-foreground mt-3 text-base sm:text-lg max-w-xl mx-auto">
            Practical business software and web platforms built to address real operational requirements.
          </p>
        </div>

        <div className="space-y-12">
          {portfolioContent.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
