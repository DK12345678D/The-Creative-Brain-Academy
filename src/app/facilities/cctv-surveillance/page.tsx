import type { Metadata } from "next";
import { FacilityDetailView } from "@/components/FacilityDetailView";
import { getFacilityBySlug } from "@/data/facilities";

const facility = getFacilityBySlug("cctv-surveillance")!;

export const metadata: Metadata = {
  title: facility.title,
  description: facility.tagline,
};

export default function CctvSurveillancePage() {
  return <FacilityDetailView facility={facility} />;
}
