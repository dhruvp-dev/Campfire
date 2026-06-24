import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils';

interface Option {
  value: string;
  label: string;
}

interface DropdownProps {
  value: string;
  onChange: (value: any) => void;
  options: Option[];
  className?: string;
  label?: string;
  ariaLabel?: string;
}

export function Dropdown({ value, onChange, options, className, label, ariaLabel }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div ref={containerRef} className={cn("relative inline-block text-left", className)}>
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="focus-ring inline-flex w-full items-center justify-between gap-x-1.5 rounded-lg bg-card px-3 py-2 text-xs font-semibold text-foreground border border-border shadow-sm hover:bg-secondary transition-all cursor-pointer"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={ariaLabel || label || "Options Menu"}
        >
          <span>
            {label && <span className="text-muted-foreground mr-1">{label}</span>}
            {selectedOption?.label || value}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 z-20 mt-1.5 w-40 origin-top-right rounded-xl bg-card border border-border/80 p-1.5 shadow-xl shadow-foreground/5 ring-1 ring-foreground/5 focus:outline-none animate-in fade-in slide-in-from-top-1 duration-150">
          <div role="listbox" aria-label={ariaLabel || label || "Select menu"} className="space-y-0.5">
            {options.map((option) => (
              <button
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "flex w-full items-center rounded-lg px-3 py-2 text-left text-xs font-semibold select-none cursor-pointer transition-all duration-150 focus-ring active:scale-[0.98]",
                  option.value === value
                    ? "bg-secondary text-primary"
                    : "text-foreground hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
