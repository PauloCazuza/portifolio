import BuildSwarm from "@/components/BuildSwarm";
import Chat from "@/components/Chat";
import CylinderCarousel from "@/components/CylinderCarousel";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeScreen from "@/components/HomeScreen";
import NavIsland from "@/components/NavIsland";
import Stack from "@/components/Stack";
import type { Lang } from "@/i18n/config";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <NavIsland lang={lang} />
      <main>
        <Hero lang={lang} />
        <BuildSwarm>
          <HomeScreen lang={lang} />
        </BuildSwarm>
        <BuildSwarm>
          <Stack lang={lang} />
        </BuildSwarm>
        <BuildSwarm>
          <Experience lang={lang} />
        </BuildSwarm>
        <BuildSwarm>
          <Chat lang={lang} />
        </BuildSwarm>
        <CylinderCarousel lang={lang} />
      </main>
      <BuildSwarm>
        <Footer lang={lang} />
      </BuildSwarm>
    </>
  );
}
