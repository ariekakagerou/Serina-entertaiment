import { api } from "@/services/api";
import { notFound } from "next/navigation";
import TalentProfileClient from "@/components/talents/TalentProfileClient";

export default async function TalentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const talent = await api.talents.getById(id);

  if (!talent) {
    notFound();
  }

  return <TalentProfileClient talent={talent} />;
}
