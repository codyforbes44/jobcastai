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
    <footer className="border-t border-border/50 bg-card/30" role="contentinfo">
      <div className="container mx-auto px-4 py-10 md:py-14">
        {/* Top section — 3-column on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link to="/">
              <img src={logo} alt="JobCastAI logo" className="h-7" />
            </Link>
            <p className="text-xs text-muted-foreground/70 max-w-[240px] text-center md:text-left leading-relaxed">
              AI voice agents that screen candidates 24/7 with natural conversations.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-foreground mb-4">
              Product
            </h3>
            <nav aria-label="Product navigation" className="flex flex-col gap-1 text-sm text-muted-foreground">
              {sectionLink("#how-it-works", "How It Works")}
              {sectionLink("#features", "Features")}
              {sectionLink("#demo", "Live Demo")}
              {sectionLink("#contact", "Contact")}
            </nav>
          </div>

          {/* Legal links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-foreground mb-4">
              Legal
            </h3>
            <nav aria-label="Legal navigation" className="flex flex-col gap-1 text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
                Terms of Service
              </Link>
              <Link to="/cookies" className="hover:text-foreground transition-colors min-h-[44px] flex items-center">
                Cookie Policy
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <address className="mt-10 pt-6 border-t border-border/30 text-center text-xs text-muted-foreground/60 not-italic">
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
