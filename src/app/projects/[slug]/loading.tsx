import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetailLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading project case study"
      className="min-h-screen bg-background text-foreground"
    >
      {/* Top Contextual Bar Skeleton */}
      <div className="border-b border-border/70 bg-background/85">
        <div className="container mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 md:px-12">
          <Skeleton className="h-9 w-36 rounded-full" />
          <div className="flex items-center gap-3">
            <Skeleton className="hidden h-4 w-24 rounded-md sm:block" />
            <Skeleton className="h-9 w-16 rounded-full" />
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
        {/* Header Skeleton */}
        <div className="mb-12 space-y-6">
          <div className="flex gap-2">
            <Skeleton className="h-7 w-28 rounded-full" />
            <Skeleton className="h-7 w-56 rounded-full" />
          </div>
          <Skeleton className="h-11 w-2/3 max-w-xl rounded-xl sm:h-12" />
          <Skeleton className="h-5 w-full max-w-2xl rounded-md" />

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-card lg:flex-row lg:items-center">
            <div className="flex gap-8">
              <div className="space-y-2">
                <Skeleton className="h-3 w-16 rounded" />
                <Skeleton className="h-4 w-40 rounded" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-20 rounded" />
                <Skeleton className="h-4 w-44 rounded" />
              </div>
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-10 w-32 rounded-full" />
              <Skeleton className="h-10 w-28 rounded-full" />
            </div>
          </div>
        </div>

        {/* Browser Frame Screenshot Skeleton */}
        <div className="mb-14 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
          <div className="flex items-center justify-between border-b border-border/80 bg-secondary/45 px-5 py-3">
            <div className="flex gap-1.5">
              <Skeleton className="h-2.5 w-2.5 rounded-full" />
              <Skeleton className="h-2.5 w-2.5 rounded-full" />
              <Skeleton className="h-2.5 w-2.5 rounded-full" />
            </div>
            <Skeleton className="h-5 w-48 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
          <div className="p-4 sm:p-6">
            <Skeleton className="aspect-[16/9] w-full rounded-2xl" />
          </div>
        </div>

        {/* Asymmetric Bento Breakdown Skeleton */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <Skeleton className="h-6 w-40 rounded-md" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-11/12 rounded" />
              <Skeleton className="h-4 w-4/5 rounded" />
            </div>
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <Skeleton className="h-6 w-52 rounded-md" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-10/12 rounded" />
              <Skeleton className="h-4 w-11/12 rounded" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <Skeleton className="h-6 w-36 rounded-md" />
              <Skeleton className="h-20 w-full rounded-xl" />
              <Skeleton className="h-20 w-full rounded-xl" />
              <Skeleton className="h-20 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">Loading project case study...</span>
    </div>
  );
}
