import { UserPlus, UserMinus } from 'lucide-react';
import type { User } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

interface ProfileHeaderProps {
  user: User;
  postsCount: number;
  onEditProfile?: () => void;
}

export function ProfileHeader({ user, postsCount: _postsCount, onEditProfile }: ProfileHeaderProps) {
  const { currentUser, isFollowing, followCreator } = useAuth();
  
  const isMe = currentUser?.id === user.id;
  const following = isFollowing(user.id);

  return (
    <div className="relative border border-border bg-card rounded-2xl p-5 md:p-6 shadow-sm mb-6 overflow-hidden">
      {/* Background decoration grid */}
      <div 
        className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      
      <div className="flex flex-col md:flex-row items-start md:items-center gap-5 relative z-10">
        {/* Avatar */}
        <Avatar
          src={user.avatarUrl}
          alt={user.name}
          className="h-16 w-16 md:h-20 md:w-20 border border-border shadow-sm shrink-0"
          fallback={user.name.slice(0, 2)}
        />

        {/* Profile Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
            <h1 className="text-lg md:text-xl font-bold text-foreground font-heading tracking-tight">
              {user.name}
            </h1>
            <span className="text-xs text-muted-foreground">
              @{user.username}
            </span>
            {user.role && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-primary/10 text-primary border border-primary/15">
                {user.role}
              </span>
            )}
          </div>

          <p className="text-xs md:text-sm text-foreground/90 max-w-xl leading-relaxed mb-3">
            {user.bio}
          </p>

          {/* Creator Stats */}
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground font-medium">
            <span className="font-semibold text-foreground">{user.followersCount}</span>
            <span>Followers</span>
            <span className="text-muted-foreground/60">•</span>
            <span className="font-semibold text-foreground">{user.followingCount}</span>
            <span>Following</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="shrink-0 w-full md:w-auto mt-2 md:mt-0">
          {isMe ? (
            <Button
              variant="outline"
              size="sm"
              onClick={onEditProfile}
              className="w-full md:w-auto text-xs font-semibold"
            >
              Edit Profile
            </Button>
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
