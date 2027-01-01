"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface ImageWithSkeletonProps extends ImageProps {
  skeletonClassName?: string;
}

export default function ImageWithSkeleton({
  className,
  skeletonClassName,
  onLoad,
  onError,
  alt,
  ...props
}: ImageWithSkeletonProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded && (
        <Skeleton
          aria-hidden="true"
          data-testid="image-skeleton"
          className={cn(
            "pointer-events-none absolute inset-0 z-10 h-full w-full rounded-none",
            skeletonClassName,
          )}
        />
      )}
      <Image
        {...props}
        alt={alt}
        className={cn(
          "transition-opacity duration-300 ease-smooth",
          isLoaded ? "opacity-100" : "opacity-0",
          className,
        )}
        onLoad={(event) => {
          setIsLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setIsLoaded(true);
          onError?.(event);
        }}
      />
    </>
  );
}
