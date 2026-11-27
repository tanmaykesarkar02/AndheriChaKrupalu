import Navbar from "./components/Navbar";
import AnnouncementBar from "./components/AnnouncementBar";
import WelcomeModal from "./components/WelcomeModal";
import Hero from "./components/Hero";
import EventDetails, { EventCard } from "./components/EventDetails";
import WhoWeAre, { Crest } from "./components/WhoWeAre";
import MissionVisionValues from "./components/MissionVisionValues";
import FestivalPoster, { PosterCard } from "./components/FestivalPoster";
import Watch from "./components/Watch";
import DotDivider from "./components/DotDivider";
import Gallery from "./components/Gallery";
import EventTable from "./components/EventTable";
import Blog from "./components/Blog";
import Newsletter from "./components/Newsletter";
import AboutUs from "./components/AboutUs";

export default function App() {
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden">
      <WelcomeModal />

      {/* Fixed top stack: Announcement bar + Navbar together */}
      <div className="fixed top-0 left-0 w-full z-50 flex flex-col">
        <AnnouncementBar />
        <Navbar />
      </div>

      {/* Spacer to push content below the fixed stack */}
      <div style={{ height: "var(--top-stack-height, 96px)" }} />
      <Hero />
      <WhoWeAre />
      <section className="px-6 sm:px-10 pb-14 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-center gap-6 lg:gap-16">
        <div className="hidden lg:block">
          <Crest />
        </div>
        <MissionVisionValues />
      </section>
      <DotDivider />
      <FestivalPoster />
      <EventDetails />
      <section className="hidden lg:flex px-6 sm:px-16 pb-16 max-w-7xl mx-auto items-stretch justify-center gap-10">
        <PosterCard />
        <EventCard />
      </section>
      <Watch />
      <Gallery />
      <DotDivider />
      <EventTable />
      <Blog />
      <Newsletter />
      <AboutUs />
    </div>
  );
}
