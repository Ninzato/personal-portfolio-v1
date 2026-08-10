import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { portfolioContent } from "@/content/portfolio";

const Footer = () => {
  const { contact } = portfolioContent;

  return (
    <footer className="mt-20 py-8">
      <div className="max-w-screen-md mx-auto px-6">
        <Separator className="mb-8" />
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted-foreground">
          {/* Copyright & Tagline */}
          <div className="text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} Ridza Kalimanto. </span>
            <span className="text-foreground/80 font-medium">
              Building practical software under the Ninzato name.
            </span>
          </div>

          {/* Social Links (Behance removed) */}
          <div className="flex items-center gap-4">
            <Link
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors p-1"
              aria-label="GitHub"
            >
              <IconBrandGithub className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors p-1"
              aria-label="LinkedIn"
            >
              <IconBrandLinkedin className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
