import type { Metadata } from "next";
import { FacilityDetailView } from "@/components/FacilityDetailView";
import { getFacilityBySlug } from "@/data/facilities";

const facility = getFacilityBySlug("smart-school-software")!;

export const metadata: Metadata = {
  title: facility.title,
  description: facility.tagline,
};

export default function SmartSchoolSoftwarePage() {
  return <FacilityDetailView facility={facility} />;
}
