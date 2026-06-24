import { UserPlus, UserMinus } from 'lucide-react';
import type { User } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

interface ProfileHeaderProps {
  user: User;
  postsCount: number;
}

export function ProfileHeader({ user, postsCount }: ProfileHeaderProps) {
  const { currentUser, isFollowing, followCreator } = useAuth();
  
  const isMe = currentUser?.id === user.id;
  const following = isFollowing(user.id);

  return (
    <div className="relative border border-border bg-card rounded-2xl p-6 md:p-8 shadow-sm mb-8 overflow-hidden">
      {/* Background decoration grid */}
      <div 
        className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
        {/* Avatar */}
        <Avatar
          src={user.avatarUrl}
          alt={user.name}
          className="h-20 w-20 md:h-24 md:w-24 border-2 border-border shadow-sm shrink-0"
          fallback={user.name.slice(0, 2)}
        />

        {/* Profile Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
            <h1 className="text-xl md:text-2xl font-bold text-foreground font-heading tracking-tight">
              {user.name}
            </h1>
            <span className="text-xs md:text-sm text-muted-foreground">
              @{user.username}
            </span>
            {user.role && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary border border-primary/15">
                {user.role}
              </span>
            )}
          </div>

          <p className="text-xs md:text-sm text-foreground/90 max-w-xl leading-relaxed mb-4">
            {user.bio}
          </p>

          {/* Creator Stats */}
          <div className="flex items-center gap-6 text-xs text-muted-foreground font-semibold">
            <div>
              <span className="text-foreground font-bold mr-1">{postsCount}</span>
              <span>discussions</span>
            </div>
            <div>
              <span className="text-foreground font-bold mr-1">{user.followersCount}</span>
              <span>followers</span>
            </div>
            <div>
              <span className="text-foreground font-bold mr-1">{user.followingCount}</span>
              <span>following</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="shrink-0 w-full md:w-auto mt-2 md:mt-0">
          {isMe ? (
            <div className="text-center px-4 py-2 border border-border/80 rounded-lg text-xs font-semibold text-muted-foreground bg-secondary/30 select-none">
              This is you
            </div>
          ) : currentUser ? (
            <Button
              variant={following ? "outline" : "default"}
              size="sm"
              onClick={() => followCreator(user.id)}
              className="w-full md:w-auto"
            >
              {following ? (
                <UserMinus className="w-3.5 h-3.5 mr-1.5" />
              ) : (
                <UserPlus className="w-3.5 h-3.5 mr-1.5" />
              )}
              {following ? "Unfollow" : "Follow"}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
