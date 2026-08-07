import PageHero from "@/components/PageHero";
import ContentCard from "@/components/ContentCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/motion/ScrollReveal";
import { pageImages } from "@/lib/content/images";
import { listPublicServices } from "@/lib/public-services";

export const metadata = {
  title: "Our Services | Elemen India",
  description:
    "Access control, CCTV, visitor management, IT infrastructure, and more.",
};

export default function OurServicesPage() {
  const services = listPublicServices();
  const mid = Math.ceil(services.length / 2);
  const rowOne = services.slice(0, mid);
  const rowTwo = services.slice(mid);

  return (
    <main>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive security and facility management solutions."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Services" }]}
        imageSrc={pageImages.ourServices}
        imageAlt="Security and surveillance systems installation"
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
            Elemen India delivers end-to-end solutions across physical security,
            workforce management, networking, and IT infrastructure — tailored to
            your facility and compliance needs.
          </p>
        </ScrollReveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <ScrollStagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            style={{ gap: 24 }}
            stagger={0.1}
          >
            {rowOne.map((service) => (
              <ScrollStaggerItem key={service.slug} variant="fade-right">
                <ContentCard
                  href={`/our-services/${service.slug}`}
                  title={service.title}
                  imageSrc={service.imageUrl}
                  imageAlt={service.title}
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
              {rowTwo.map((service) => (
                <ScrollStaggerItem key={service.slug} variant="fade-left">
                  <ContentCard
                    href={`/our-services/${service.slug}`}
                    title={service.title}
                    imageSrc={service.imageUrl}
                    imageAlt={service.title}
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
