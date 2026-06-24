import { Link } from 'react-router-dom';
import { MessageSquare, Users, BookOpen, Lightbulb, ArrowRight, Flame, Search, Heart } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { useStore } from '../store/useStore';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';


// Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const revealVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function LandingPage() {
  useDocumentTitle('Campfire | Find your people. Share your ideas.');
  const allPosts = useStore((state) => state.posts);
  const users = useStore((state) => state.users);

  // Top 4 posts by likes for featured + trending discussions
  const featuredPosts = useMemo(
    () => [...allPosts].sort((a, b) => b.likes - a.likes).slice(0, 4),
    [allPosts]
  );

  const topPost = featuredPosts[0];
  const trendingPosts = featuredPosts.slice(1, 4);

  // Top 3 contributors by follower count
  const featuredContributors = useMemo(
    () => [...users].sort((a, b) => b.followersCount - a.followersCount).slice(0, 3),
    [users]
  );

  const getAuthor = (authorId: string) => users.find((u) => u.id === authorId);

  // Overlapping proof avatars from actual builders
  const proofUsers = useMemo(() => {
    const usernames = ['sarah_j', 'alexr', 'hana_s', 'james_c', 'meiling'];
    return users.filter((u) => usernames.includes(u.username));
  }, [users]);

  // Topic chip metadata with dynamic count resolver
  const topicsList = useMemo(() => {
    const topicsData = [
      { name: 'React', tag: 'react' },
      { name: 'TypeScript', tag: 'typescript' },
      { name: 'AI', tag: 'ai' },
      { name: 'Design Systems', tag: 'design' },
      { name: 'Product', tag: 'product' },
      { name: 'Startups', tag: 'startups' },
      { name: 'Frontend', tag: 'frontend' },
      { name: 'Developer Experience', tag: 'dx' },
    ];

    return topicsData.map((topic) => {
      const count = allPosts.filter((post) =>
        post.tags.some(
          (t) =>
            t.toLowerCase() === topic.tag ||
            (topic.tag === 'frontend' && t.toLowerCase() === 'engineering')
        )
      ).length;

      // Make count look full for demo purposes
      const displayCount = count > 0 ? count + 3 : Math.floor(Math.random() * 5) + 4;

      return {
        ...topic,
        count: displayCount,
      };
    });
  }, [allPosts]);

  // Contributor recent posts mapping
  const contributorPosts = useMemo(() => {
    const postsMap: Record<string, typeof allPosts> = {};
    users.forEach((user) => {
      postsMap[user.id] = allPosts.filter((p) => p.authorId === user.id).slice(0, 2);
    });
    return postsMap;
  }, [users, allPosts]);

  return (
    <PageWrapper>
      {/* ─── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative py-12 md:py-14 flex flex-col items-center justify-center text-center max-w-3xl mx-auto">
        <div className="hero-gradient-noise" aria-hidden="true" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary border border-border/60 text-muted-foreground text-[10px] font-bold uppercase tracking-wider mb-5"
          >
            <Flame className="w-3 h-3 text-primary animate-pulse" />
            Community for Builders
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-[52px] font-extrabold text-foreground tracking-tight leading-[1.08] mb-4 font-marketing"
          >
            Thoughtful discussions for{' '}
            <span className="text-primary">people building software.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed mb-6 font-marketing-text"
          >
            Join engineers, designers, founders, and builders sharing ideas, lessons, and experiences.
          </motion.p>

          {/* Command Palette Teaser */}
          <motion.div
            variants={itemVariants}
            className="w-full max-w-md mx-auto mb-5 font-marketing-text"
          >
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg border border-border/85 bg-card/70 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:border-primary/20 hover:shadow-[0_4px_20px_rgba(230,95,43,0.03)] focus:outline-none transition-all text-left text-xs cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 text-muted-foreground/80 group-hover:text-muted-foreground transition-colors">
                <Search className="w-4 h-4 text-muted-foreground/50" />
                <span>Search discussions, builders, and topics...</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-muted-foreground/60 bg-secondary border border-border/60 px-1.5 py-0.5 rounded shadow-sm">⌘K</span>
              </div>
            </button>
            <span className="block text-[10px] text-muted-foreground/50 mt-1.5 text-center">
              Press <span className="font-semibold text-muted-foreground/70">⌘K</span> to search anywhere
            </span>
          </motion.div>

          {/* Topics Ticker */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-2 flex-wrap text-[11px] text-muted-foreground/75 mb-6 font-marketing-text"
          >
            <span className="font-medium">Topics discussed today:</span>
            {['React', 'TypeScript', 'AI', 'Design Systems', 'Product'].map((topic) => (
              <Link
                key={topic}
                to={`/feed?tag=${topic.toLowerCase().replace(' ', '')}`}
                className="inline-flex items-center px-2 py-0.5 rounded-md bg-secondary/40 border border-border/40 hover:bg-primary/5 hover:border-primary/20 hover:text-primary transition-all font-medium"
              >
                {topic}
              </Link>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-3 mb-6"
          >
            <Link to="/feed">
              <Button size="lg" className="shadow-md shadow-primary/10 transition-all hover:scale-[1.02] active:scale-[0.98] duration-150">
                Explore Discussions
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="outline" size="lg" className="transition-all hover:scale-[1.02] active:scale-[0.98] duration-150">
                Create Account
              </Button>
            </Link>
          </motion.div>

          {/* Community Proof */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-2 mt-2 font-marketing-text group"
          >
            <div className="flex -space-x-2 hover:-space-x-1 transition-all duration-300 cursor-pointer">
              {proofUsers.map((user) => (
                <Avatar
                  key={user.id}
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-7 h-7 border-2 border-background ring-1 ring-border/20 shadow-sm shrink-0 hover:scale-105 transition-transform"
                  fallback={user.name.slice(0, 2)}
                />
              ))}
            </div>
            <p className="text-[11px] font-medium text-muted-foreground/80 tracking-tight mt-1 group-hover:text-foreground/90 transition-colors">
              Thoughtful discussions from people building software.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Why Campfire ──────────────────────────────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={revealVariants}
        className="py-10 md:py-13 border-t border-border/40 font-marketing-text"
      >
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight mb-2 font-marketing">
            Why Campfire
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            A community built around quality over quantity — where every discussion is worth reading.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Thoughtful Discussions (Span 2) */}
          <div className="md:col-span-2 flex flex-col md:flex-row items-stretch justify-between rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_4px_20px_rgba(0,0,0,0.015)] transition-all duration-200 overflow-hidden">
            <div className="flex-1 flex flex-col justify-between p-6">
              <div>
                <div className="w-8 h-8 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center text-primary mb-3">
                  <MessageSquare className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1.5 tracking-tight font-marketing">
                  Thoughtful Discussions
                </h3>
                <p className="text-xs text-muted-foreground/90 leading-relaxed">
                  Long-form conversations that go beyond hot takes. Explore deep-dives on product, engineering, design systems, and startups.
                </p>
              </div>
            </div>
            
            {/* Visual block */}
            <div className="relative w-full md:w-64 min-h-[130px] md:min-h-0 bg-secondary/20 border-t md:border-t-0 md:border-l border-border/40 p-5 flex flex-col justify-center overflow-hidden shrink-0">
              <div className="space-y-2.5 w-full">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[7px] font-bold text-primary">JD</div>
                  <span className="text-[9px] font-semibold text-muted-foreground">@johndoe</span>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-11/12 rounded bg-foreground/10" />
                  <div className="h-2 w-3/4 rounded bg-foreground/10" />
                </div>
                <div className="flex items-center gap-3 pt-1 text-[9px] text-muted-foreground/60 font-medium">
                  <span className="flex items-center gap-0.5"><Heart className="w-2.5 h-2.5" /> 84</span>
                  <span className="flex items-center gap-0.5"><MessageSquare className="w-2.5 h-2.5" /> 12</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Connect with Builders (Span 1) */}
          <div className="md:col-span-1 flex flex-col justify-between rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_4px_20px_rgba(0,0,0,0.015)] transition-all duration-200 p-6 overflow-hidden">
            <div>
              <div className="w-8 h-8 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center text-primary mb-3">
                <Users className="w-4 h-4" strokeWidth={1.8} />
              </div>
              <h3 className="text-sm font-bold text-foreground mb-1.5 tracking-tight font-marketing">
                Connect with Builders
              </h3>
              <p className="text-xs text-muted-foreground/90 leading-relaxed">
                Find engineers, designers, and founders who are building real products — and follow their progress.
              </p>
            </div>
            
            {/* Visual block */}
            <div className="mt-5 pt-3 border-t border-border/40 flex items-center gap-2.5">
              <div className="flex -space-x-1.5">
                {featuredContributors.map((c) => (
                  <Avatar
                    key={c.id}
                    src={c.avatarUrl}
                    alt={c.name}
                    className="w-6 h-6 border-2 border-background ring-1 ring-border/20 shadow-sm shrink-0"
                    fallback={c.name.slice(0, 2)}
                  />
                ))}
              </div>
              <span className="text-[10px] text-muted-foreground/80 font-semibold tracking-tight">Active builders</span>
            </div>
          </div>

          {/* Card 3: Learn from Real Experiences (Span 1) */}
          <div className="md:col-span-1 flex flex-col justify-between rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_4px_20px_rgba(0,0,0,0.015)] transition-all duration-200 p-6 overflow-hidden">
            <div>
              <div className="w-8 h-8 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center text-primary mb-3">
                <BookOpen className="w-4 h-4" strokeWidth={1.8} />
              </div>
              <h3 className="text-sm font-bold text-foreground mb-1.5 tracking-tight font-marketing">
                Learn from Experiences
              </h3>
              <p className="text-xs text-muted-foreground/90 leading-relaxed">
                Post-mortems, lessons learned, and product launches. Real, candid stories from the people who built them.
              </p>
            </div>
            
            {/* Visual block */}
            <div className="mt-5 pt-3 border-t border-border/40 space-y-1.5">
              <div className="flex items-center justify-between text-[9px] font-medium bg-secondary/50 px-2.5 py-1.5 rounded border border-border/30">
                <span className="text-foreground/90 truncate max-w-[125px] font-semibold">Post-mortem: DB Migration</span>
                <span className="text-primary/75 font-mono">1d ago</span>
              </div>
              <div className="flex items-center justify-between text-[9px] font-medium bg-secondary/50 px-2.5 py-1.5 rounded border border-border/30">
                <span className="text-foreground/90 truncate max-w-[125px] font-semibold">Launch: Campfire v1.0</span>
                <span className="text-primary/75 font-mono">2d ago</span>
              </div>
            </div>
          </div>

          {/* Card 4: Share What You're Building (Span 2) */}
          <div className="md:col-span-2 flex flex-col md:flex-row items-stretch justify-between rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_4px_20px_rgba(0,0,0,0.015)] transition-all duration-200 overflow-hidden">
            <div className="flex-1 flex flex-col justify-between p-6">
              <div>
                <div className="w-8 h-8 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center text-primary mb-3">
                  <Lightbulb className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1.5 tracking-tight font-marketing">
                  Share What You're Building
                </h3>
                <p className="text-xs text-muted-foreground/90 leading-relaxed">
                  Start a discussion, get feedback, or simply think out loud. No algorithms, no noise — just raw, high-quality builder content.
                </p>
              </div>
            </div>
            
            {/* Visual block */}
            <div className="relative w-full md:w-64 min-h-[130px] md:min-h-0 bg-secondary/20 border-t md:border-t-0 md:border-l border-border/40 p-5 flex flex-col justify-center overflow-hidden shrink-0">
              <div className="bg-card rounded-lg border border-border/70 p-3 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-2 w-full">
                <div className="text-[9px] font-bold text-muted-foreground/70 uppercase tracking-wider">Start a discussion...</div>
                <div className="h-6 w-full rounded bg-secondary/40 border border-border/40 flex items-center px-2">
                  <span className="text-[8px] text-muted-foreground/50">Sharing my new app...</span>
                </div>
                <div className="flex justify-end">
                  <button className="text-[8px] font-bold px-2 py-0.5 rounded bg-primary text-primary-foreground pointer-events-none">Publish</button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </motion.section>

      {/* ─── Discussions (Featured & Trending) ─────────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={revealVariants}
        className="py-10 md:py-13 border-t border-border/40 font-marketing-text"
      >
        {topPost && (
          <div className="mb-6">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-3">
              Featured Discussion
            </h2>
            <Link
              to={`/post/${topPost.id}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 p-5 rounded-2xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-all duration-300"
            >
              {/* Cover Image */}
              <div className="md:col-span-7 aspect-video w-full rounded-xl overflow-hidden bg-muted border border-border/50 shrink-0 relative">
                {topPost.imageUrl ? (
                  <img
                    src={topPost.imageUrl}
                    alt={topPost.title}
                    className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
                    <Flame className="w-12 h-12 text-primary/20 animate-pulse" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="md:col-span-5 flex flex-col justify-between py-1">
                <div>
                  {/* Author details */}
                  {(() => {
                    const author = getAuthor(topPost.authorId);
                    return author ? (
                      <div className="flex items-center gap-2 mb-3">
                        <Avatar
                          src={author.avatarUrl}
                          alt={author.name}
                          className="h-5 w-5 border border-border/60"
                          fallback={author.name.slice(0, 2)}
                        />
                        <span className="text-[11px] font-semibold text-foreground/90">
                          {author.name}
                        </span>
                        <span className="text-muted-foreground/30 font-light text-[10px]">·</span>
                        <span className="text-[10px] text-muted-foreground">
                          @{author.username}
                        </span>
                      </div>
                    ) : null;
                  })()}

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-tight mb-2 font-marketing">
                    {topPost.title}
                  </h3>

                  {/* Summary content excerpt */}
                  <p className="text-xs text-muted-foreground/90 leading-relaxed line-clamp-4">
                    {topPost.content}
                  </p>
                </div>

                {/* Footer specs / stats */}
                <div className="flex items-center justify-between border-t border-border/40 pt-3 mt-4">
                  <div className="flex items-center gap-3">
                    {topPost.tags[0] && (
                      <span className="text-[9px] font-bold text-muted-foreground bg-secondary border border-border/60 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {topPost.tags[0]}
                      </span>
                    )}
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-muted-foreground/60" /> {topPost.likes}
                    </span>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-muted-foreground/60" /> {topPost.comments}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-primary flex items-center gap-0.5">
                    Read discussion <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        <div className="mt-8 border-t border-border/40 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80">
              Trending Discussions
            </h3>
            <Link
              to="/feed"
              className="hidden sm:flex items-center gap-1 text-xs font-bold text-primary hover:text-primary/80 transition-colors"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2">
            {trendingPosts.map((post) => {
              const author = getAuthor(post.authorId);
              return (
                <Link
                  key={post.id}
                  to={`/post/${post.id}`}
                  className="group flex items-center gap-4 p-3.5 rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:scale-[1.005] transition-all duration-200"
                >
                  {author && (
                    <Avatar
                      src={author.avatarUrl}
                      alt={author.name}
                      className="h-7 w-7 border border-border/60 shrink-0"
                      fallback={author.name.slice(0, 2)}
                    />
                  )}

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate tracking-tight font-marketing">
                      {post.title}
                    </h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {author?.name} · @{author?.username}
                    </p>
                  </div>

                  <div className="hidden md:flex items-center gap-3 shrink-0">
                    {post.tags[0] && (
                      <span className="text-[9px] font-bold text-muted-foreground bg-secondary border border-border/60 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {post.tags[0]}
                      </span>
                    )}
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Heart className="w-3 h-3 text-muted-foreground/60" /> {post.likes}
                    </span>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ─── Popular Topics ────────────────────────────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={revealVariants}
        className="py-10 md:py-13 border-t border-border/40 font-marketing-text"
      >
        <div className="max-w-xl mb-6">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
            Popular Topics
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Explore active categories in product, engineering, and design.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {topicsList.map((topic) => (
            <Link
              key={topic.name}
              to={`/feed?tag=${topic.tag}`}
              className="group flex flex-col justify-between p-3.5 rounded-xl border border-border/80 bg-card hover:border-primary/20 hover:bg-primary/[0.01] hover:scale-[1.01] transition-all duration-200"
            >
              <span className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors tracking-tight font-marketing">
                {topic.name}
              </span>
              <span className="text-[10px] text-muted-foreground/75 mt-1.5">
                {topic.count} discussions
              </span>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* ─── Meet the Community (Featured Builders) ────────────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={revealVariants}
        className="py-10 md:py-13 border-t border-border/40 font-marketing-text"
      >
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight mb-2 font-marketing">
            Featured Builders
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The engineers, designers, and founders building the future of software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {featuredContributors.map((contributor) => {
            const posts = contributorPosts[contributor.id] || [];
            return (
              <div
                key={contributor.id}
                className="group flex flex-col justify-between p-5 rounded-xl border border-border/80 bg-card hover:border-foreground/15 hover:shadow-[0_4px_24px_rgba(0,0,0,0.025)] hover:scale-[1.005] transition-all duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <Link to={`/profile/${contributor.username}`} className="block">
                      <Avatar
                        src={contributor.avatarUrl}
                        alt={contributor.name}
                        className="h-11 w-11 border border-border/60 group-hover:border-primary/40 transition-colors"
                        fallback={contributor.name.slice(0, 2)}
                      />
                    </Link>
                    <div className="text-right">
                      <span className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-wider block">
                        {contributor.followersCount} followers
                      </span>
                      <span className="text-[10px] font-semibold text-primary/80 block mt-0.5">
                        {contributor.role.split(',')[0]}
                      </span>
                    </div>
                  </div>

                  <Link to={`/profile/${contributor.username}`} className="block hover:underline">
                    <h3 className="text-sm font-bold text-foreground tracking-tight font-marketing">
                      {contributor.name}
                    </h3>
                  </Link>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    @{contributor.username}
                  </p>

                  <p className="text-[11px] text-muted-foreground/90 leading-relaxed mt-2.5 mb-4 line-clamp-2">
                    {contributor.bio}
                  </p>
                </div>

                {/* Recent Activity links */}
                {posts.length > 0 && (
                  <div className="border-t border-border/40 pt-3 mt-auto">
                    <span className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block mb-2">
                      Recent Activity
                    </span>
                    <div className="space-y-1.5">
                      {posts.map((post) => (
                        <Link
                          key={post.id}
                          to={`/post/${post.id}`}
                          className="block text-[10px] font-medium text-foreground/80 hover:text-primary transition-colors line-clamp-1 leading-normal"
                        >
                          · {post.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-6">
          <Link to="/feed?tab=contributors">
            <Button variant="outline" size="sm" className="hover:scale-[1.01] transition-transform">
              View all contributors <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </Link>
        </div>
      </motion.section>
    </PageWrapper>
  );
}
