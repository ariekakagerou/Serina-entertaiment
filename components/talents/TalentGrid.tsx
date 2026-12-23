import { api } from "@/services/api";
import TalentCard from "./TalentCard";

interface TalentGridProps {
  featuredOnly?: boolean;
}

export default async function TalentGrid({ featuredOnly }: TalentGridProps) {
  let talents = await api.talents.getAll();

  if (featuredOnly) {
    talents = talents.filter((t) => t.isFeatured);
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-8">
      {talents.map((talent) => (
        <TalentCard key={talent.id} talent={talent} />
      ))}
    </div>
  );
}
