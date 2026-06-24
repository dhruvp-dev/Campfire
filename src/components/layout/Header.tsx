import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut, Search } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../ui/Avatar';
import { Logo } from '../ui/Logo';
import { CommandPalette } from './CommandPalette';

export function Header() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Global K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key?.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Custom event listener to open palette from landing page
  useEffect(() => {
    const handleOpenPalette = () => {
      setIsPaletteOpen(true);
    };
    window.addEventListener('open-command-palette', handleOpenPalette);
    return () => window.removeEventListener('open-command-palette', handleOpenPalette);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 w-full bg-background/80 backdrop-blur-md border-b border-border/40 z-40">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left Side: Logo & Tagline */}
        <div className="flex flex-col">
          <Link 
            to="/feed" 
            className="focus-ring rounded-lg flex items-center group select-none animate-fade-in"
          >
            <Logo variant="full" size="md" />
          </Link>
          <span className="hidden lg:block text-[9px] text-muted-foreground/75 mt-0.5 tracking-tight leading-none font-ui font-medium select-none">
            Thoughtful discussions for people building software.
          </span>
        </div>

        {/* Global Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          <Link to="/feed?tab=explore" className="focus-ring rounded text-sm font-medium text-muted-foreground hover:text-foreground transition-colors font-ui nav-link-underline">
            Explore
          </Link>
          <Link to="/feed?tab=discussions" className="focus-ring rounded text-sm font-medium text-muted-foreground hover:text-foreground transition-colors font-ui nav-link-underline">
            Community
          </Link>
          <Link to="/feed?tab=trending" className="focus-ring rounded text-sm font-medium text-muted-foreground hover:text-foreground transition-colors font-ui nav-link-underline">
            Trending
          </Link>
          <Link to="/" className="focus-ring rounded text-sm font-medium text-muted-foreground hover:text-foreground transition-colors font-ui nav-link-underline">
            About
          </Link>
        </nav>

        {/* Center: Search box triggers command palette */}
        <div className="hidden md:block">
          <button
            onClick={() => setIsPaletteOpen(true)}
            className="focus-ring flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/80 bg-secondary/35 text-xs text-muted-foreground/80 hover:border-border hover:text-muted-foreground focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(230,95,43,0.12)] transition-all cursor-pointer w-48 font-ui text-left select-none outline-none"
          >
            <Search className="w-3.5 h-3.5 text-muted-foreground/60" />
            <span className="flex-1">Search...</span>
            <span className="text-[9px] font-bold bg-card border border-border/60 px-1 rounded">⌘K</span>
          </button>
        </div>

        {/* Right Nav Action Side */}
        <div className="flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  navigate('/feed?new=true');
                }}
                className="focus-ring inline-flex items-center justify-center font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/95 shadow-sm text-xs h-8 px-3 transition-all duration-150 hover:scale-[1.02] cursor-pointer"
              >
                New Discussion
              </button>

              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="focus-ring rounded-full border border-border/60 hover:border-primary/40 hover:shadow-[0_0_12px_rgba(230,95,43,0.12)] transition-all cursor-pointer p-0.5"
                  aria-expanded={isMenuOpen}
                  aria-haspopup="true"
                  aria-label="User profile options"
                >
                  <Avatar 
                    src={currentUser.avatarUrl} 
                    alt={currentUser.name} 
                    className="h-8 w-8"
                    fallback={currentUser.name.slice(0, 2)}
                  />
                </button>

                {isMenuOpen && (
                  <div 
                    className="absolute right-0 mt-2.5 w-56 rounded-2xl bg-card border border-border/80 p-1.5 shadow-xl shadow-foreground/5 ring-1 ring-foreground/5 animate-in fade-in slide-in-from-top-2 duration-200 z-50 origin-top-right focus:outline-none"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    {/* User Profile Header Card */}
                    <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-secondary/35 border-b border-border/40 mb-1.5 select-none">
                      <Avatar 
                        src={currentUser.avatarUrl} 
                        alt={currentUser.name} 
                        className="h-8 w-8 border border-border/60 shadow-sm"
                        fallback={currentUser.name.slice(0, 2)}
                      />
                      <div className="flex flex-col min-w-0">
                        <p className="text-xs font-bold text-foreground truncate leading-tight font-ui">{currentUser.name}</p>
                        <p className="text-[10px] text-muted-foreground truncate font-ui mt-0.5">@{currentUser.username}</p>
                      </div>
                    </div>
                    
                    {/* Action Items */}
                    <div className="space-y-0.5">
                      <Link
                        to={`/profile/${currentUser.username}`}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground/90 hover:text-foreground hover:bg-secondary/70 transition-all duration-150 active:scale-[0.98] focus-ring"
                        role="menuitem"
                      >
                        <User className="w-4 h-4 text-muted-foreground/80 transition-colors" />
                        <span>My Profile</span>
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-50/50 transition-all duration-150 active:scale-[0.98] focus-ring cursor-pointer"
                        role="menuitem"
                      >
                        <LogOut className="w-4 h-4 text-rose-400 transition-colors" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link 
                to="/signin" 
                className="focus-ring px-3.5 py-1.5 text-xs font-semibold rounded-lg text-foreground hover:bg-secondary transition-colors"
              >
                Sign In
              </Link>
              <Link 
                to="/signup" 
                className="focus-ring px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/95 transition-all shadow-sm shadow-primary/10 hover:scale-[1.02] active:scale-[0.98] duration-150"
              >
                Join
              </Link>
            </div>
          )}
        </div>

      </div>

      {/* Command Palette Overlay */}
      <CommandPalette 
        isOpen={isPaletteOpen} 
        onClose={() => setIsPaletteOpen(false)} 
      />
    </header>
  );
}
