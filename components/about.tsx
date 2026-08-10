import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { HTMLAttributes } from "react";
import { GithubLogo } from "./icons";
import { portfolioContent } from "@/content/portfolio";
import { IconBrandLinkedin } from "@tabler/icons-react";

const About = () => {
  const { about, contact } = portfolioContent;

  return (
    <section id="about" className="relative py-20 px-6 border-t border-border/40">
      <div className="max-w-screen-md mx-auto">
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          <ProfileImage className="hidden md:block" />

          {/* Content */}
          <div className="flex-1 md:text-left">
            <Badge variant="secondary" className="mb-4">
              {about.heading}
            </Badge>
            <ProfileImage className="mt-3 mb-8 block md:hidden" />

            <h2 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight text-foreground">
              {about.greeting}
            </h2>

            <div className="text-muted-foreground mb-8 text-sm sm:text-base leading-relaxed space-y-4">
              <p>{about.storyParagraph1}</p>
              <p>{about.storyParagraph2}</p>
              <p className="text-xs sm:text-sm font-medium text-muted-foreground/80 italic">
                {about.identityNote}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-start">
              <Button className="rounded-full cursor-pointer" asChild>
                <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer">
                  <GithubLogo className="mr-2 h-4 w-4" aria-hidden="true" />
                  GitHub Profile
                </a>
              </Button>

              <Button
                variant="outline"
                className="rounded-full shadow-none cursor-pointer"
                asChild
              >
                <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <IconBrandLinkedin className="mr-2 h-4 w-4" aria-hidden="true" />
                  LinkedIn Profile
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProfileImage = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("w-48 h-48 md:w-60 md:h-60 flex-shrink-0 mx-auto", className)}
    {...props}
  >
    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-accent border-2 border-border shadow-sm">
      <Image
        src={portfolioContent.about.profilePhoto}
        alt="Ridza Kalimanto profile photo"
        className="object-cover"
        fill
        sizes="(max-width: 768px) 192px, 240px"
      />
    </div>
  </div>
);

export default About;
