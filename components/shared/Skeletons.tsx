import React from 'react';

export function TalentGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-8">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="animate-pulse space-y-3">
          <div className="aspect-[3/4] bg-muted" />
          <div className="space-y-1.5">
            <div className="h-4 w-2/3 bg-muted" />
            <div className="h-3 w-1/2 bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skeletons() {
  return <TalentGridSkeleton count={4} />;
}
