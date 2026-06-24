import { Link } from 'react-router-dom';
import {
  Sparkles,
  Layers,
  Accessibility,
  Search,
  BarChart2,
  Database
} from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';

export default function LandingPage() {
  const stats = [
    { value: '10+', label: 'Design & Engineering Leaders' },
    { value: '20+', label: 'Deep-dive Technical Posts' },
    { value: '50+', label: 'Threaded Brainstorms' },
    { value: '< 100ms', label: 'Optimistic UI Updates' }
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'Warmed-Light Aesthetic',
      description: 'Carefully curated SaaS color palette prioritizing typographic hierarchy and subtle border outlines over generic templates.'
    },
    {
      icon: Layers,
      title: 'Code Splitting & Suspense',
      description: 'Route-based lazy loading with responsive shimmer skeleton states to ensure layout shifts are nonexistent.'
    },
    {
      icon: Accessibility,
      title: 'Keyboard Accessible & Focus Rings',
      description: 'Full screen-reader compliance with clean outline states, semantic WAI-ARIA markers, and scroll management.'
    },
    {
      icon: Search,
      title: 'Global Search & Sorting',
      description: 'Debounced indexing across titles, tag lists, text content, and authors with sorting parameters.'
    },
    {
      icon: BarChart2,
      title: 'Centralized Product Analytics',
      description: 'Synchronous event capturing for posts, likes, followers, and searches printed to a beautiful dev logger.'
    },
    {
      icon: Database,
      title: 'State Persistence',
      description: 'Zustand-powered localStorage state synchronizing optimistic counts, comments, and logins across pages.'
    }
  ];

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 flex flex-col items-center justify-center text-center max-w-4xl mx-auto overflow-hidden">
        {/* Subtle background glow */}
        <div 
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/15 text-primary text-[10px] font-extrabold uppercase tracking-wider mb-6">
          <Sparkles className="w-3 h-3 text-primary animate-pulse" />
          Welcome to the Campfire Community
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight font-heading leading-[1.05] mb-6">
          Gather around the <span className="text-primary bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">Campfire</span>
        </h1>
        
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed mb-10">
          A high-fidelity developer ecosystem showcasing elite frontend engineering standards. Share technical insights, follow industry leaders, and engage in high-context discussions.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link to="/feed">
            <Button size="lg" className="shadow-lg shadow-primary/20">
              Gather around the feed
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="outline" size="lg">
              Join as creator
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-10 border-y border-border/40 my-8 bg-card/25 rounded-2xl p-6">
        <h2 className="sr-only">Platform Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-extrabold text-primary font-heading tracking-tight mb-1">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="py-16 md:py-24">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight font-heading mb-3">
            Built for engineering excellence
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Every layer is crafted to simulate a modern, production-grade SaaS application with full performance, accessibility, and state management frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div 
                key={i} 
                className="flex flex-col p-6 rounded-xl border border-border bg-card shadow-sm hover:shadow-md hover:border-border/80 transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 border border-primary/15">
                  <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-2 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground/90 leading-relaxed flex-1">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </PageWrapper>
  );
}
