import { AvailabilityBadge } from "@/components/ui/availability-badge";
import { Button } from "@/components/ui/button";
import { portfolioContent, getWhatsAppUrl, getEmailUrl } from "@/content/portfolio";
import {
  IconBrandWhatsapp,
  IconMail,
  IconBrandGithub,
  IconBrandLinkedin,
  IconGlobe,
  IconLanguage,
  IconTag,
} from "@tabler/icons-react";

const Contact = () => {
  const { contactSection, contact } = portfolioContent;

  return (
    <section id="contact" className="relative py-20 px-6 border-t border-border/40">
      <div className="max-w-screen-md mx-auto">
        <div className="p-8 sm:p-12 rounded-2xl border border-border bg-card shadow-sm space-y-8 text-center sm:text-left">
          {/* Availability Indicator */}
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 pb-6 border-b border-border/40">
            <AvailabilityBadge className="text-xs" />

            <span className="text-xs text-muted-foreground font-mono">
              Direct Freelance Contact
            </span>
          </div>

          {/* Heading & Copy */}
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {contactSection.heading}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              {contactSection.copy}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Button
              size="lg"
              className="rounded-full text-base px-8 border-accent-green-border bg-accent-green text-accent-green-foreground hover:bg-accent-green/90 cursor-pointer shadow-sm"
              asChild
            >
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandWhatsapp className="mr-2 h-5 w-5" aria-hidden="true" />
                {contactSection.whatsappActionLabel}
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-full text-base px-8 cursor-pointer"
              asChild
            >
              <a href={getEmailUrl()}>
                <IconMail className="mr-2 h-5 w-5" aria-hidden="true" />
                {contactSection.emailActionLabel}
              </a>
            </Button>
          </div>

          {/* Details Bar */}
          <div className="pt-6 border-t border-border/40 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <IconGlobe className="h-4 w-4 text-accent-green flex-shrink-0" aria-hidden="true" />
              <span>{contact.location}</span>
            </div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <IconLanguage className="h-4 w-4 text-accent-green flex-shrink-0" aria-hidden="true" />
              <span>{contact.languages}</span>
            </div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <IconTag className="h-4 w-4 text-accent-green flex-shrink-0" aria-hidden="true" />
              <span>{contact.pricing}</span>
            </div>
          </div>

          {/* Social Connections */}
          <div className="flex items-center justify-center sm:justify-start gap-4 text-muted-foreground pt-2">
            <span className="text-xs font-semibold uppercase text-foreground">Find me on:</span>
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors p-1"
              aria-label="GitHub Profile"
            >
              <IconBrandGithub className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors p-1"
              aria-label="LinkedIn Profile"
            >
              <IconBrandLinkedin className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
