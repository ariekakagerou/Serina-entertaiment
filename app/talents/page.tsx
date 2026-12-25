import { api } from "@/services/api";
import TalentDirectory from "@/components/talents/TalentDirectory";

export default async function TalentsPage() {
  const talents = await api.talents.getAll();

  return (
    <div className="container mx-auto px-4 py-10 sm:py-16">
      <div className="flex flex-col mb-8 sm:mb-12 max-w-3xl">
        <span className="text-champagne font-semibold tracking-[0.25em] uppercase mb-2 text-[11px] sm:text-xs">
          Official Agency Roster · 専属タレント一覧
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold mb-3 sm:mb-4">
          Elite Talents Directory
        </h1>
        <p className="text-muted-foreground text-sm sm:text-lg leading-relaxed font-light">
          Explore our exclusive representation of high-fashion runway models, commercial campaign faces, and dramatic cinema actresses based in Tokyo. Click any profile to inspect their interactive 3D Comp Card.
        </p>
      </div>

      <TalentDirectory initialTalents={talents} />
    </div>
  );
}
