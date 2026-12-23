import type { Metadata } from "next";
import { FacilityDetailView } from "@/components/FacilityDetailView";
import { getFacilityBySlug } from "@/data/facilities";

const facility = getFacilityBySlug("well-equipped-labs")!;

export const metadata: Metadata = {
  title: facility.title,
  description: facility.tagline,
};

export default function WellEquippedLabsPage() {
  return <FacilityDetailView facility={facility} />;
}
