import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/JobCastAI_Logo.png";
import { Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const sectionLink = (href: string, label: string) =>
    isHome ? (
      <a href={href} className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
        {label}
      </a>
    ) : (
      <Link to={`/${href}`} className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
        {label}
      </Link>
    );

  return (
    <footer className="border-t border-border/50 py-10 md:py-12" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Link to="/">
              <img src={logo} alt="JobCastAI logo" className="h-7" />
            </Link>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm text-muted-foreground">
            {sectionLink("#how-it-works", "How It Works")}
            {sectionLink("#features", "Features")}
            {sectionLink("#demo", "Demo")}
            {sectionLink("#contact", "Contact")}
          </nav>

          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Legal links */}
        <nav aria-label="Legal" className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground/70">
          <Link to="/privacy" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
            Privacy Policy
          </Link>
          <span className="text-border" aria-hidden="true">|</span>
          <Link to="/terms" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
            Terms of Service
          </Link>
          <span className="text-border" aria-hidden="true">|</span>
          <Link to="/cookies" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
            Cookie Policy
          </Link>
        </nav>

        <address className="mt-6 pt-6 border-t border-border/30 text-center text-xs text-muted-foreground/60 not-italic">
          <p>© {new Date().getFullYear()} JobCastAI. All rights reserved.</p>
          <p className="mt-1">
            Powered by{" "}
            <a
              href="https://applyai.jobs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/60 hover:text-primary transition-colors"
            >
              ApplyAI.jobs
            </a>
          </p>
        </address>
      </div>
    </footer>
  );
};

export default Footer;
