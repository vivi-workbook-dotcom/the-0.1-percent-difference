import { useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { EcosystemHero } from "../components/EcosystemHero";
import { UpcomingEvents } from "../components/UpcomingEvents";
import { Formats } from "../components/Formats";
import { WhosInTheRoom } from "../components/WhosInTheRoom";
import { JoinTheStreet } from "../components/JoinTheStreet";
import { Conferences } from "../components/Conferences";
import { PastEvents } from "../components/PastEvents";
import { PodcastStills } from "../components/PodcastSkills";
import { useHasUpcomingEvents } from "../hooks/useHasUpcomingEvents";
import { Footer } from "../components/Footer";

// The homepage is a stack of self-contained modules: add, remove or reorder them here.
export function Home() {
  const hasEvents = useHasUpcomingEvents();

  useEffect(() => {
    document.title = "The Product Street | Conferences, Community & The Show";
  }, []);

  return (
    <>
      <Navbar />
      <EcosystemHero hasEvents={hasEvents} />
      {hasEvents && <UpcomingEvents />}
      <Formats />
      <WhosInTheRoom />
      <JoinTheStreet />
      <Conferences />
      <PastEvents />
      <PodcastStills />
      <Footer variant="home" hasEvents={hasEvents} />
    </>
  );
}
