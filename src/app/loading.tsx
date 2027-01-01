import { Skeleton } from "@/components/ui/skeleton";

export default function HomeLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading portfolio"
      className="min-h-screen bg-background px-6 pt-6 pb-16 md:px-12"
    >
      {/* Floating Pill Navbar Skeleton */}
      <div className="mx-auto mb-16 flex w-max items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-2 shadow-sm">
        <Skeleton className="h-8 w-20 rounded-full" />
        <Skeleton className="hidden h-8 w-16 rounded-full md:block" />
        <Skeleton className="hidden h-8 w-24 rounded-full md:block" />
        <Skeleton className="hidden h-8 w-24 rounded-full md:block" />
        <Skeleton className="hidden h-8 w-20 rounded-full md:block" />
        <Skeleton className="h-8 w-14 rounded-full" />
      </div>

      {/* Hero Split Layout Skeleton */}
      <div className="container mx-auto max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-[680px] space-y-6">
            <Skeleton className="h-7 w-52 rounded-full" />
            <div className="space-y-3">
              <Skeleton className="h-12 w-3/4 rounded-xl sm:h-14" />
              <Skeleton className="h-12 w-2/3 rounded-xl sm:h-14" />
            </div>
            <Skeleton className="h-6 w-5/6 rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full max-w-xl rounded-md" />
              <Skeleton className="h-4 w-4/5 max-w-lg rounded-md" />
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Skeleton className="h-11 w-36 rounded-full" />
              <Skeleton className="h-11 w-40 rounded-full" />
            </div>
            <div className="flex items-center gap-3 pt-4">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-10 w-10 rounded-full" />
            </div>
          </div>

          {/* 3D Badge Card Skeleton */}
          <div className="hidden h-[520px] items-center justify-center md:flex">
            <div className="flex flex-col items-center">
              <Skeleton className="h-24 w-4 rounded-t-full" />
              <div className="flex h-72 w-52 flex-col items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-card">
                <Skeleton className="h-4 w-28 rounded-full" />
                <Skeleton className="h-32 w-28 rounded-xl" />
                <Skeleton className="h-4 w-32 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">Loading portfolio content...</span>
    </div>
  );
}
