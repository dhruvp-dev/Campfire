import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../ui/Avatar';
import { Logo } from '../ui/Logo';

export function Header() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 w-full bg-background/80 backdrop-blur-md border-b border-border/40 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <Link 
          to="/feed" 
          className="focus-ring rounded-lg flex items-center group select-none"
        >
          <Logo variant="full" size="md" />
        </Link>

        {/* Global Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          <Link to="/feed" className="focus-ring rounded text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Discussions
          </Link>
          <Link to="/" className="focus-ring rounded text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            About
          </Link>
          <a href="#features" className="focus-ring rounded text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Features
          </a>
        </nav>

        {/* Right Nav Action Side */}
        <div className="flex items-center gap-4">
          {currentUser ? (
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
                  className="absolute right-0 mt-2 w-48 rounded-xl bg-card border border-border p-1 shadow-lg ring-1 ring-black ring-opacity-5 animate-in fade-in duration-100"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <div className="px-3 py-2 border-b border-border/40 mb-1">
                    <p className="text-xs font-bold text-foreground truncate">{currentUser.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">@{currentUser.username}</p>
                  </div>
                  
                  <Link
                    to={`/profile/${currentUser.username}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-secondary/60 transition-colors focus-ring"
                    role="menuitem"
                  >
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                    My Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors focus-ring cursor-pointer"
                    role="menuitem"
                  >
                    <LogOut className="w-3.5 h-3.5 text-red-400" />
                    Sign Out
                  </button>
                </div>
              )}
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
                className="focus-ring px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/95 transition-colors shadow-sm shadow-primary/10"
              >
                Join
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
