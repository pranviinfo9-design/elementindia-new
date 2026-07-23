import HomeHero from "@/components/home/HomeHero";
import HomeServices from "@/components/home/HomeServices";
import HomeFeatures from "@/components/home/HomeFeatures";
import HomeAbout from "@/components/home/HomeAbout";
import HomeProductGrid from "@/components/home/HomeProductGrid";
import HomePortfolio from "@/components/home/HomePortfolio";
import HomeSupport from "@/components/home/HomeSupport";
import HomeCctvExperience from "@/components/home/HomeCctvExperience";
import HomeWhyChoose from "@/components/home/HomeWhyChoose";
import HomeFaq from "@/components/home/HomeFaq";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import HomeStats from "@/components/home/HomeStats";
import HomeLatestNews from "@/components/home/HomeLatestNews";
import HomeAnimatedSection from "@/components/home/HomeAnimatedSection";
import HomeSmoothScroll from "@/components/home/HomeSmoothScroll";
import ScrollToTop from "@/components/home/ScrollToTop";
import { listProducts } from "@/lib/server/catalog-store";
import { listPublishedBlogs } from "@/lib/server/blogs-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, blogs] = await Promise.all([listProducts(), listPublishedBlogs(3)]);

  return (
    <HomeSmoothScroll>
      <main className="home-page">
        <HomeHero />
        <HomeAnimatedSection variant="fade-up">
          <HomeServices />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-up" delay={0.05}>
          <HomeFeatures />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-right">
          <HomeAbout />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-up">
          <HomeProductGrid products={products} />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-left">
          <HomePortfolio />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-up">
          <HomeSupport />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-right">
          <HomeCctvExperience />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="zoom-in">
          <HomeWhyChoose />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-up">
          <HomeFaq />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-up">
          <HomeTestimonials />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-up">
          <HomeStats />
        </HomeAnimatedSection>
        <HomeAnimatedSection variant="fade-up">
          <HomeLatestNews posts={blogs} />
        </HomeAnimatedSection>
        <ScrollToTop />
      </main>
    </HomeSmoothScroll>
  );
}
