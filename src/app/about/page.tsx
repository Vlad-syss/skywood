import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { AboutPage } from "@/widgets/about-page";
import { MobileTabBar } from "@/widgets/mobile-tabbar";

export default function About() {
  return (
    <main style={{ paddingBottom: 120 }}>
      <SiteHeader active="about" />
      <MobileHeader />
      <AboutPage />
      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}
