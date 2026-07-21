// Esqueletos de carga animados. Variantes: base, card, table row y table completa.
import { cn } from '../utils/cn';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('animate-pulse rounded-md bg-slate-800', className)} />
  );
}

export function SkeletonCard() {
  return (
    <div className="p-6 rounded-lg border border-slate-800 bg-brand-card">
      <Skeleton className="h-4 w-24 mb-2" />
      <Skeleton className="h-8 w-16" />
    </div>
  );
}

export function SkeletonTableRow() {
  return (
    <div className="flex items-center gap-4 px-4 py-3 border-b border-slate-800">
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-4 w-24 flex-1" />
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-4 w-12" />
      <Skeleton className="h-4 w-16" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-brand-card overflow-hidden">
      <div className="flex items-center gap-4 px-4 py-3 border-b border-slate-700 bg-slate-900/50">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-24 flex-1" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-16" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonTableRow key={i} />
      ))}
    </div>
  );
}
