import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import usePageMeta from "@/hooks/usePageMeta";
import CTAButton from "@/components/ui/CTAButton";

const NotFound = () => {
  usePageMeta({
    title: "Page Not Found — JobCastAI",
    description: "The page you're looking for doesn't exist.",
    noindex: true,
  });

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-md"
      >
        <p className="text-8xl md:text-9xl font-display font-bold gradient-text mb-4">
          404
        </p>
        <h1 className="text-xl md:text-2xl font-display font-semibold mb-3">
          Page not found
        </h1>
        <p className="text-muted-foreground text-sm md:text-base mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/">
            <CTAButton variant="primary">
              <Home className="w-4 h-4" />
              Back to Home
            </CTAButton>
          </Link>
          <button onClick={() => window.history.back()}>
            <CTAButton variant="outline">
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </CTAButton>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
