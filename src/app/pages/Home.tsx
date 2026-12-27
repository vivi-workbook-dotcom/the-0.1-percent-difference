import { useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { EcosystemHero } from "../components/EcosystemHero";
import { Conferences } from "../components/Conferences";
import { PastEvents } from "../components/PastEvents";
import { PodcastStills } from "../components/PodcastSkills";
import { Footer } from "../components/Footer";

// The homepage is a stack of self-contained modules: add, remove or reorder them here.
export function Home() {
  useEffect(() => {
    document.title = "The Product Street | Conferences, Community & The Show";
  }, []);

  return (
    <>
      <Navbar
        links={[
          { label: "Past Summits", id: "past-events" },
          { label: "The Show", id: "podcast" },
        ]}
      />
      <EcosystemHero />
      <Conferences />
      <PastEvents />
      <PodcastStills />
      <Footer variant="home" />
    </>
  );
}
