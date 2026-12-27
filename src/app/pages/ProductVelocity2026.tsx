import { useEffect } from "react";
import { AnnouncementBar } from "../components/AnnouncementBar";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Sessions } from "../components/Sessions";
import { FoodPartners } from "../components/FoodPartners";
import { Theme } from "../components/Theme";
import { Partners } from "../components/Partners";
import { Footer } from "../components/Footer";

export function ProductVelocity2026() {
  useEffect(() => {
    document.title = "The Product Velocity Summit — That's a Wrap! | The Product Street";
  }, []);

  return (
    <>
      <AnnouncementBar />
      <Navbar
        offsetTop={38}
        links={[
          { label: "Theme", id: "theme" },
          { label: "Highlights", id: "sessions" },
        ]}
      />
      <Hero />
      <Sessions />
      <FoodPartners />
      <Theme />
      <Partners />
      <Footer variant="summit" />
    </>
  );
}
