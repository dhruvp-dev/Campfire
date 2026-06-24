import { Skeleton } from '../ui/Skeleton';

export function FeedSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div 
          key={index}
          className="flex flex-col rounded-xl border border-border bg-card overflow-hidden h-[380px]"
        >
          {/* Image Shimmer */}
          <Skeleton className="w-full aspect-video rounded-none border-b border-border/40 shrink-0" />
          
          {/* Card Content Shimmer */}
          <div className="flex flex-col flex-1 p-5 gap-4">
            {/* Header row */}
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-full shrink-0" />
              <div className="flex-1 flex flex-col gap-1.5">
                <Skeleton className="h-3 w-24 rounded" />
                <Skeleton className="h-2 w-16 rounded" />
              </div>
            </div>
            
            {/* Title & Preview */}
            <div className="flex-1 flex flex-col gap-2">
              <Skeleton className="h-4.5 w-full rounded" />
              <Skeleton className="h-3.5 w-[85%] rounded" />
              <Skeleton className="h-3.5 w-[60%] rounded" />
            </div>

            {/* Tags */}
            <div className="flex gap-2">
              <Skeleton className="h-5 w-12 rounded" />
              <Skeleton className="h-5 w-16 rounded" />
            </div>

            {/* Footer row */}
            <div className="flex justify-between items-center border-t border-border/40 pt-3 mt-auto">
              <div className="flex gap-2">
                <Skeleton className="h-7 w-12 rounded-lg" />
                <Skeleton className="h-7 w-12 rounded-lg" />
              </div>
              <Skeleton className="h-7 w-7 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
