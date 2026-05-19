import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { HomeHero } from "@/widgets/home-hero";
import { HomeCategories } from "@/widgets/home-categories";
import { HomeFeatured } from "@/widgets/home-featured";
import { Home3DPromo } from "@/widgets/home-3d-promo";
import { HomeStory } from "@/widgets/home-story";
import { HomeReviews } from "@/widgets/home-reviews";
import { MobileTabBar } from "@/widgets/mobile-tabbar";
import { getProducts, getCategories } from "@/entities/product/api";

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getProducts({ limit: 4 }),
    getCategories(),
  ]);
  return (
    <main style={{ paddingBottom: 80 }}>
      <SiteHeader active="home" />
      <MobileHeader />
      <HomeHero />
      <HomeCategories categories={categories} />
      <HomeFeatured products={products} />
      <Home3DPromo />
      <HomeStory />
      <HomeReviews />
      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}
