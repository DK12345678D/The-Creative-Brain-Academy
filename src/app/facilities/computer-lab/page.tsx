import type { Metadata } from "next";
import { FacilityDetailView } from "@/components/FacilityDetailView";
import { getFacilityBySlug } from "@/data/facilities";

const facility = getFacilityBySlug("computer-lab")!;

export const metadata: Metadata = {
  title: facility.title,
  description: facility.tagline,
};

export default function ComputerLabPage() {
  return <FacilityDetailView facility={facility} />;
}
