import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';

export function Footer() {
  return (
    <footer className="w-full bg-card border-t border-border/40 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and Brand */}
          <div className="flex items-center select-none">
            <Logo variant="full" size="sm" />
            <span className="text-xs text-muted-foreground ml-4">
              © {new Date().getFullYear()} Campfire Inc.
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-8" aria-label="Footer Navigation">
            <Link to="/" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
              About
            </Link>
            <Link to="/feed" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
              Community
            </Link>
            <a href="#privacy" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
              Privacy
            </a>
            <a href="#contact" className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors focus-ring rounded">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
