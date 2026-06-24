import React, { createContext, useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';

interface TabsContextProps {
  value: string;
  onValueChange: (value: string) => void;
  variant?: 'default' | 'linear';
}

const TabsContext = createContext<TabsContextProps | null>(null);

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  variant?: 'default' | 'linear';
}

export function Tabs({ defaultValue, value, onValueChange, variant = 'default', className, children, ...props }: TabsProps) {
  const [localValue, setLocalValue] = useState(defaultValue);
  const activeValue = value !== undefined ? value : localValue;

  const handleValueChange = (newValue: string) => {
    if (value === undefined) {
      setLocalValue(newValue);
    }
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  return (
    <TabsContext.Provider value={{ value: activeValue, onValueChange: handleValueChange, variant }}>
      <div className={cn("w-full", className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const context = useContext(TabsContext);
  const isLinear = context?.variant === 'linear';

  return (
    <div
      role="tablist"
      className={cn(
        isLinear
          ? "flex items-center gap-6 border-b border-border/60 w-full bg-transparent p-0 rounded-none text-muted-foreground"
          : "inline-flex items-center justify-center rounded-xl bg-secondary/80 p-1 text-muted-foreground border border-border/40",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function TabsTrigger({ value, className, children, ...props }: TabsTriggerProps) {
  const context = useContext(TabsContext);
  if (!context) throw new Error("TabsTrigger must be used within Tabs");
  const isActive = context.value === value;
  const isLinear = context.variant === 'linear';

  return (
    <button
      role="tab"
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      onClick={() => context.onValueChange(value)}
      className={cn(
        "focus-ring inline-flex items-center justify-center whitespace-nowrap text-sm font-semibold select-none transition-all duration-150 cursor-pointer relative",
        isLinear
          ? "px-1 py-3 border-b-2 bg-transparent rounded-none hover:text-foreground border-transparent text-muted-foreground"
          : cn(
              "rounded-lg px-4 py-2.5 hover:bg-card/30 hover:text-foreground border border-transparent",
              isActive 
                ? "bg-card text-foreground shadow-sm shadow-black/[0.02] border border-border/40" 
                : "text-muted-foreground"
            ),
        isActive && isLinear && "text-foreground font-bold",
        className
      )}
      {...props}
    >
      {children}
      {isLinear && isActive && (
        <motion.div
          layoutId="active-tab-line"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary z-10"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </button>
  );
}

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function TabsContent({ value, className, children, ...props }: TabsContentProps) {
  const context = useContext(TabsContext);
  if (!context) throw new Error("TabsContent must be used within Tabs");
  const isActive = context.value === value;

  if (!isActive) return null;

  return (
    <div
      role="tabpanel"
      tabIndex={0}
      className={cn("mt-4 focus-ring rounded-lg", className)}
      {...props}
    >
      {children}
    </div>
  );
}
