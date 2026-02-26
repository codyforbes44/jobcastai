import { motion } from "framer-motion";
import { ReactNode } from "react";
import usePageMeta from "@/hooks/usePageMeta";

interface LegalPageLayoutProps {
  title: string;
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  lastUpdated?: string;
  children: ReactNode;
}

const LegalPageLayout = ({
  title,
  metaTitle,
  metaDescription,
  canonical,
  lastUpdated = "February 26, 2026",
  children,
}: LegalPageLayoutProps) => {
  usePageMeta({ title: metaTitle, description: metaDescription, canonical });

  return (
    <section className="pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">
            {title}
          </h1>
          <p className="text-muted-foreground mb-10 md:mb-12">
            Last updated: {lastUpdated}
          </p>
          <div className="prose prose-sm max-w-none space-y-8 text-foreground/90">
            {children}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LegalPageLayout;
