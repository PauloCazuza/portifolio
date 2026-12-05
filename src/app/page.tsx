import Chat from "@/components/Chat";
import CylinderCarousel from "@/components/CylinderCarousel";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeScreen from "@/components/HomeScreen";
import NavIsland from "@/components/NavIsland";
import Stack from "@/components/Stack";
import BuildSwarm from "@/components/BuildSwarm";
import { projects } from "@/content/profile";

export default function Page() {
  return (
    <>
      <NavIsland />
      <main>
        <Hero />
        <BuildSwarm>
          <HomeScreen />
        </BuildSwarm>
        <BuildSwarm>
          <Stack />
        </BuildSwarm>
        <BuildSwarm>
          <Experience />
        </BuildSwarm>
        <BuildSwarm>
          <Chat />
        </BuildSwarm>
        <CylinderCarousel projects={projects} />
      </main>
      <BuildSwarm>
        <Footer />
      </BuildSwarm>
    </>
  );
}
