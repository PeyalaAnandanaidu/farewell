import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Timeline from "@/components/Timeline";
import GalleryPreview from "@/components/GalleryPreview";
import MemoryWall from "@/components/MemoryWall";
import Footer from "@/components/Footer";
import FarewellMessage from "@/components/FarewellMessage";
import Achievements from "@/components/Achievements";

export default function Home() {
  return (
    <>
      <Hero />
      <Countdown />
      <FarewellMessage />
      <Timeline />
      <GalleryPreview />
      <MemoryWall />
      <Achievements />
      <Footer />
    </>
  );
}
