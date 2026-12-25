import React from 'react';

export interface ShowcaseFeatureItem {
  icon: React.ReactNode;
  title: string;
  badge: string;
  description: string;
}

export default function ShowcaseFeatureGrid({
  label,
  trailingLabel,
  items,
}: {
  label: string;
  trailingLabel?: string;
  items: ShowcaseFeatureItem[];
}) {
  return (
    <div className="relative z-10 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </span>
        {trailingLabel && (
          <span className="text-[11px] font-mono text-champagne">
            {trailingLabel}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-border bg-background/75 p-4 space-y-2 hover:border-primary/45 transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/12 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-champagne">
                {item.badge}
              </span>
            </div>
            <h3 className="font-heading text-base font-bold text-foreground">
              {item.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
