import PageHero from "@/components/PageHero";
import PromoBanner from "@/components/PromoBanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { pageImages } from "@/lib/content/images";
import { listProducts } from "@/lib/server/catalog-store";

export const metadata = {
  title: "Top Deals | Elemen India",
  description: "Special offers on CCTV and security packages from Elemen India.",
};

export const dynamic = "force-dynamic";

export default async function TopDealsPage() {
  const products = await listProducts();

  return (
    <main>
      <PageHero
        title="Top Deals"
        subtitle="Limited-time offers on CCTV and security installations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Top Deals" },
        ]}
        imageSrc={pageImages.topDeals}
        imageAlt="CCTV and security special offers"
      />
      <ScrollReveal variant="soft-pop" spring>
        <PromoBanner />
      </ScrollReveal>
      <ScrollReveal variant="rise-scale" spring delay={0.08}>
        <FeaturedProducts products={products} />
      </ScrollReveal>
    </main>
  );
}
