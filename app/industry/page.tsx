import PageHero from "@/components/PageHero";
import ContentCard from "@/components/ContentCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/motion/ScrollReveal";
import { industryIntro } from "@/lib/content/industries";
import { pageImages, getIndustryImage } from "@/lib/content/images";
import { industries } from "@/lib/site-pages";

export const metadata = {
  title: "Industry | Elemen India",
  description: "Security and management solutions tailored for your industry.",
};

export default function IndustryPage() {
  const mid = Math.ceil(industries.length / 2);
  const rowOne = industries.slice(0, mid);
  const rowTwo = industries.slice(mid);

  return (
    <main>
      <PageHero
        title="Industry"
        subtitle="Solutions tailored for every sector we serve."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industry" }]}
        imageSrc={pageImages.industry}
        imageAlt="Commercial buildings and industry sectors"
      />
      <section className="site-content-section" style={{ maxWidth: 1100 }}>
        <ScrollReveal variant="clip-up" spring>
          <p
            style={{
              fontSize: 15,
              color: "var(--text-mid)",
              lineHeight: 1.9,
              marginBottom: 36,
            }}
          >
            {industryIntro}
          </p>
        </ScrollReveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <ScrollStagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            style={{ gap: 24 }}
            stagger={0.1}
          >
            {rowOne.map((item) => (
              <ScrollStaggerItem key={item.slug} variant="fade-right">
                <ContentCard
                  href={`/industry/${item.slug}`}
                  title={item.label}
                  imageSrc={getIndustryImage(item.slug)}
                  imageAlt={item.label}
                />
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>

          {rowTwo.length > 0 ? (
            <ScrollStagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              style={{ gap: 24 }}
              stagger={0.1}
              delayChildren={0.06}
            >
              {rowTwo.map((item) => (
                <ScrollStaggerItem key={item.slug} variant="fade-left">
                  <ContentCard
                    href={`/industry/${item.slug}`}
                    title={item.label}
                    imageSrc={getIndustryImage(item.slug)}
                    imageAlt={item.label}
                  />
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          ) : null}
        </div>
      </section>
    </main>
  );
}
