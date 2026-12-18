import FeaturedProjects from "@/components/FeaturedProjects";
import LabClubs from "@/components/LabClubs";
import LegacyProjectLinks from "@/components/LegacyProjectLinks";
import MajorEvents from "@/components/MajorEvents";
import ResearchHighlight from "@/components/ResearchHighlight";
import Social from "@/components/Social";
import Team from "@/components/Team";
import VolunteerRequest from "@/components/VolunteerRequest";
import WhatWeDo from "@/components/WhatWeDo";

export default function Home() {
  return (
    <main id="main-content" className="flex-1" tabIndex={-1}>
      <LegacyProjectLinks />
      <FeaturedProjects />
      <ResearchHighlight />
      <WhatWeDo />
      <MajorEvents />
      <LabClubs />
      <Team />
      <VolunteerRequest />
      <Social />
    </main>
  );
}
