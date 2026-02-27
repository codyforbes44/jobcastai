import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogIn, LayoutDashboard } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/JobCastAI_Logo.png";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Demo", href: "#demo" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const { user, isLoading: authLoading } = useAuth();

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 20);
      if (mobileOpen) setMobileOpen(false);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, [mobileOpen]);

  // Close on outside click
  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [mobileOpen]);

  const renderLink = (link: { label: string; href: string }, className: string, onClick?: () => void) =>
    isHome ? (
      <a key={link.href} href={link.href} onClick={onClick} className={className}>
        {link.label}
      </a>
    ) : (
      <Link key={link.href} to={`/${link.href}`} onClick={onClick} className={className}>
        {link.label}
      </Link>
    );

  return (
    <motion.nav
      role="navigation"
      aria-label="Main navigation"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/50" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4" ref={mobileMenuRef}>
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="JobCastAI logo — AI Voice Recruiting" className="h-20" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            renderLink(link, "text-sm text-muted-foreground hover:text-foreground transition-colors")
          )}
          <ThemeToggle />
          {!authLoading && (
            user ? (
              <Link
                to="/admin"
                className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors min-h-[44px] flex items-center gap-2"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            ) : (
              <Link
                to="/auth"
                className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors min-h-[44px] flex items-center gap-2"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
            )
          )}
          {isHome ? (
            <a
              href="#contact"
              className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors min-h-[44px] flex items-center"
            >
              Book a Call
            </a>
          ) : (
            <Link
              to="/#contact"
              className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors min-h-[44px] flex items-center"
            >
              Book a Call
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/50 px-4 pb-4 overflow-hidden"
          >
            {navLinks.map((link) =>
              renderLink(
                link,
                "block py-3 text-muted-foreground hover:text-foreground transition-colors min-h-[44px] flex items-center",
                () => setMobileOpen(false)
              )
            )}
            {!authLoading && (
              user ? (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3 text-muted-foreground hover:text-foreground transition-colors min-h-[44px]"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3 text-muted-foreground hover:text-foreground transition-colors min-h-[44px]"
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>
              )
            )}
            <div className="flex items-center justify-between pt-2 border-t border-border/30 mt-2">
              <span className="text-xs text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
