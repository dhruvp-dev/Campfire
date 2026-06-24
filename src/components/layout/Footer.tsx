import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
      className="w-full bg-card border-t border-border/40 py-16 mt-auto font-ui"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-border/40">
          
          {/* Brand Col */}
          <div className="md:col-span-6 flex flex-col items-start gap-4">
            <Logo variant="full" size="md" className="group" />
            <p className="text-xs sm:text-sm text-muted-foreground/80 max-w-sm leading-relaxed">
              Thoughtful discussions for people building software. Share deep-dives, gather inputs, and connect with builders.
            </p>
          </div>

          {/* Nav links Col */}
          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold text-foreground/80 tracking-widest uppercase select-none">Explore</span>
              <Link to="/feed?tab=explore" className="text-xs text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
                Feed Explorer
              </Link>
              <Link to="/feed?tab=trending" className="text-xs text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
                Trending Discussions
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold text-foreground/80 tracking-widest uppercase select-none">Community</span>
              <Link to="/feed?tab=contributors" className="text-xs text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
                Contributors
              </Link>
              <Link to="/feed?tab=discussions" className="text-xs text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
                Discussions
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold text-foreground/80 tracking-widest uppercase select-none">Campfire</span>
              <Link to="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
                About
              </Link>
              <a href="#privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
                Privacy Policy
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Metadata Credit stack */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Campfire Inc. All rights reserved.
          </span>
          <span className="font-medium flex items-center gap-1 flex-wrap justify-center sm:justify-end">
            Hand-crafted by{' '}
            <a 
              href="https://dhruvp.tech" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-foreground font-bold hover:text-primary transition-colors underline decoration-primary/30 decoration-2 underline-offset-2"
            >
              Dhruv
            </a>
          </span>
        </div>
      </div>
    </motion.footer>
  );
}
