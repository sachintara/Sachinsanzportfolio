import { Link } from "wouter";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-background text-foreground">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md text-center px-6"
      >
        <span className="font-serif text-primary text-6xl block mb-6">404</span>
        <h1 className="font-serif text-3xl mb-4">Page not found</h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 border-b border-foreground/30 hover:border-foreground pb-1 transition-colors"
        >
          Return Home
          <span>→</span>
        </Link>
      </motion.div>
    </div>
  );
}
