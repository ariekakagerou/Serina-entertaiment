import React from "react";
import Image from "next/image";
import Link from "next/link";

import { Talent } from "@/types";

interface TalentCardProps {
  talent: Talent;
}

export default function TalentCard({ talent }: TalentCardProps) {
  return (
    <Link href={`/talents/${talent.id}`} className="group block overflow-hidden bg-card">
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <Image
          src={talent.mainImage}
          alt={talent.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6">
          <p className="text-primary font-medium text-sm mb-1 uppercase tracking-widest">{talent.category}</p>
          <h3 className="text-white text-xl font-heading font-bold">{talent.name}</h3>
        </div>
      </div>
      <div className="py-4 px-1 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-heading font-semibold group-hover:text-primary transition-colors">{talent.name}</h3>
          <p className="text-muted-foreground text-xs uppercase tracking-tighter">{talent.category}</p>
        </div>
        <div className="w-8 h-[1px] bg-border group-hover:w-12 group-hover:bg-primary transition-all" />
      </div>
    </Link>
  );
}
