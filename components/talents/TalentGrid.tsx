import { api } from "@/services/api";
import TalentCard from "./TalentCard";

interface TalentGridProps {
  featuredOnly?: boolean;
}

export default async function TalentGrid({ featuredOnly }: TalentGridProps) {
  let talents = await api.talents.getAll();

  if (featuredOnly) {
    talents = talents.filter(t => t.isFeatured);
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {talents.map((talent) => (
        <TalentCard key={talent.id} talent={talent} />
      ))}
    </div>
  );
}
