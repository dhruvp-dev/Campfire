import { Link } from 'react-router-dom';
import { MessageSquare, Users, BookOpen, Lightbulb, ArrowRight, Flame } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { useStore } from '../store/useStore';
import { useMemo } from 'react';

const WHY_CAMPFIRE = [
  {
    icon: MessageSquare,
    title: 'Thoughtful Discussions',
    description:
      'Long-form conversations that go beyond hot takes. Explore deep-dives on product, engineering, design systems, and startups.',
  },
  {
    icon: Users,
    title: 'Connect with Builders',
    description:
      'Find engineers, designers, and founders who are building real things — and follow their work.',
  },
  {
    icon: BookOpen,
    title: 'Learn from Real Experiences',
    description:
      'Post-mortems, lessons learned, product launches. Candid stories from the people who built them.',
  },
  {
    icon: Lightbulb,
    title: "Share What You're Building",
    description:
      "Start a discussion, get feedback, or simply think out loud. No engagement algorithms \u2014 just quality.",
  },
];

export default function LandingPage() {
  const allPosts = useStore((state) => state.posts);
  const users = useStore((state) => state.users);

  // Top 3 posts by likes for featured discussions
  const featuredPosts = useMemo(
    () => [...allPosts].sort((a, b) => b.likes - a.likes).slice(0, 3),
    [allPosts]
  );

  // Top 3 contributors by follower count
  const featuredContributors = useMemo(
    () => [...users].sort((a, b) => b.followersCount - a.followersCount).slice(0, 3),
    [users]
  );

  const getAuthor = (authorId: string) => users.find((u) => u.id === authorId);

  return (
    <PageWrapper>

      {/* ─── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative py-16 md:py-20 flex flex-col items-center justify-center text-center max-w-3xl mx-auto">
        {/* Subtle background glow */}
        <div
          className="absolute -top-8 left-1/2 -translate-x-1/2 w-[400px] h-[180px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary border border-border/60 text-muted-foreground text-[10px] font-bold uppercase tracking-wider mb-6">
          <Flame className="w-3 h-3 text-primary" />
          Community for Builders
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-extrabold text-foreground tracking-tight leading-[1.06] mb-5">
          Thoughtful discussions for{' '}
          <span className="text-primary">people building software.</span>
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed mb-8">
          Join engineers, designers, founders, and builders sharing ideas, lessons, and experiences.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Link to="/feed">
            <Button size="lg" className="shadow-md shadow-primary/15">
              Explore Discussions
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="outline" size="lg">
              Create Account
            </Button>
          </Link>
        </div>
      </section>

      {/* ─── Why Campfire ──────────────────────────────────────────────────── */}
      <section className="py-12 md:py-16 border-t border-border/40">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight mb-2">
            Why Campfire
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            A community built around quality over quantity — where every discussion is worth reading.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CAMPFIRE.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-5 rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_2px_16px_rgba(0,0,0,0.02)] transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center text-primary mb-3">
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground/90 leading-relaxed flex-1">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Featured Discussions ──────────────────────────────────────────── */}
      <section className="py-12 md:py-16 border-t border-border/40">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight mb-1">
              Featured Discussions
            </h2>
            <p className="text-xs text-muted-foreground">
              A taste of what the community is talking about right now.
            </p>
          </div>
          <Link
            to="/feed"
            className="hidden sm:flex items-center gap-1 text-xs font-bold text-primary hover:text-primary/80 transition-colors"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {featuredPosts.map((post) => {
            const author = getAuthor(post.authorId);
            return (
              <Link
                key={post.id}
                to={`/post/${post.id}`}
                className="group flex items-center gap-4 p-4 rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_2px_16px_rgba(0,0,0,0.02)] transition-all duration-200"
              >
                {/* Author avatar */}
                {author && (
                  <Avatar
                    src={author.avatarUrl}
                    alt={author.name}
                    className="h-8 w-8 border border-border/60 shrink-0"
                    fallback={author.name.slice(0, 2)}
                  />
                )}

                {/* Title + author */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate tracking-tight">
                    {post.title}
                  </h3>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {author?.name} · @{author?.username}
                  </p>
                </div>

                {/* Tags + stats */}
                <div className="hidden md:flex items-center gap-3 shrink-0">
                  {post.tags[0] && (
                    <span className="text-[9px] font-bold text-muted-foreground bg-secondary border border-border/60 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {post.tags[0]}
                    </span>
                  )}
                  <span className="text-[10px] text-muted-foreground font-medium">
                    {post.likes} likes
                  </span>
                </div>

                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>

        <Link to="/feed" className="sm:hidden mt-4 flex items-center gap-1 text-xs font-bold text-primary">
          View all discussions <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* ─── Meet the Community ────────────────────────────────────────────── */}
      <section className="py-12 md:py-16 border-t border-border/40">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight mb-1">
            Meet the Community
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The engineers, designers, and founders publishing on Campfire.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {featuredContributors.map((contributor) => (
            <Link
              key={contributor.id}
              to={`/profile/${contributor.username}`}
              className="group flex flex-col items-center text-center p-6 rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_2px_16px_rgba(0,0,0,0.02)] transition-all duration-200"
            >
              <Avatar
                src={contributor.avatarUrl}
                alt={contributor.name}
                className="h-14 w-14 border-2 border-border/60 group-hover:border-primary/40 transition-colors mb-3"
                fallback={contributor.name.slice(0, 2)}
              />
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors tracking-tight">
                {contributor.name}
              </h3>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-0.5 mb-2">
                {contributor.role}
              </p>
              <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
                {contributor.bio}
              </p>
              <p className="text-[9px] font-bold text-muted-foreground/60 mt-3 uppercase tracking-wider">
                {contributor.followersCount} followers
              </p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-6">
          <Link to="/feed?tab=contributors">
            <Button variant="outline" size="sm">
              View all contributors <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </Link>
        </div>
      </section>

    </PageWrapper>
  );
}
