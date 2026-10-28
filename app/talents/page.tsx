import { api } from "@/services/api";
import TalentDirectory from "@/components/talents/TalentDirectory";

export default async function TalentsPage() {
  const talents = await api.talents.getAll();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col mb-12 max-w-3xl">
        <span className="text-primary font-semibold tracking-widest uppercase mb-2 text-sm">
          Official Agency Roster
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4">
          Elite Talents Directory
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed font-light">
          Explore our exclusive representation of high-fashion runway models, commercial campaign faces, and dramatic cinema actresses based in Tokyo.
        </p>
      </div>
      
      <TalentDirectory initialTalents={talents} />
    </div>
  );
}
