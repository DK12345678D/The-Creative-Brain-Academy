import { HeroSection } from "@/components/home/HeroSection";
import { AlumniShowcase } from "@/components/home/AlumniShowcase";
import { LeadershipDesk } from "@/components/home/LeadershipDesk";
import { HighlightsBento } from "@/components/home/HighlightsBento";
import { EventsNewsSection } from "@/components/home/EventsNewsSection";
import { MediaShowcase } from "@/components/home/MediaShowcase";
import { FacultyMarquee } from "@/components/home/FacultyMarquee";
import { FacilitiesExplorer } from "@/components/home/FacilitiesExplorer";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AlumniShowcase />
      <LeadershipDesk />
      <HighlightsBento />
      <EventsNewsSection />
      <MediaShowcase />
      <FacultyMarquee />
      <FacilitiesExplorer />
      <EnquirySection />
    </>
  );
}
