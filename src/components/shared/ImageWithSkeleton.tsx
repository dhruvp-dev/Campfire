import { useState } from 'react';
import type { ImgHTMLAttributes } from 'react';
import { cn } from '../../utils';

interface ImageWithSkeletonProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
}

export function ImageWithSkeleton({
  src,
  alt,
  className,
  wrapperClassName,
  ...props
}: ImageWithSkeletonProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted aspect-video w-full rounded-lg border border-border/40",
        wrapperClassName
      )}
    >
      {/* Shimmer Skeleton Placeholder */}
      {!isLoaded && !hasError && (
        <div 
          className="absolute inset-0 bg-gradient-to-r from-muted via-accent to-muted bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]"
          style={{
            backgroundImage: 'linear-gradient(90deg, #F5F2EE 25%, #EBE7E0 50%, #F5F2EE 75%)',
            backgroundSize: '200% 100%'
          }}
          aria-hidden="true"
        />
      )}

      {/* Fallback image if source fails */}
      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground text-xs font-medium">
          Failed to load image
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn(
            "h-full w-full object-cover transition-all duration-500 ease-out",
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95",
            className
          )}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          {...props}
        />
      )}
    </div>
  );
}
