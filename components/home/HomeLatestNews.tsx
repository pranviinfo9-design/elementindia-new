"use client";

import { useState } from "react";
import Link from "next/link";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import ScrollReveal, {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/motion/ScrollReveal";
import { homeNewsFallback, homeNewsSection } from "@/lib/content/home-sections";
import { homeImages } from "@/lib/content/home-images";
import type { BlogPost } from "@/lib/catalog-types";

type NewsItem = {
  id: string;
  slug: string;
  title: string;
  category: string;
  imageUrl: string;
  publishedAt: string;
  featured?: boolean;
};

type Props = {
  posts?: BlogPost[];
};

const FALLBACK_IMAGES = [
  homeImages.blog.cctvGuide,
  homeImages.solutions.biometric,
  homeImages.hero.cctv,
];

function formatNewsDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    .toUpperCase()
    .replace(",", ",");
}

function resolveImage(url: string | undefined, index: number) {
  const trimmed = url?.trim();
  if (trimmed) return trimmed;
  return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
}

function toNewsItems(posts: BlogPost[]): NewsItem[] {
  if (posts.length === 0) return homeNewsFallback;

  return posts.slice(0, 3).map((post, index) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    category: post.category?.toUpperCase() || "NEWS",
    imageUrl: resolveImage(post.imageUrl, index),
    publishedAt: post.publishedAt,
    featured: index === 1,
  }));
}

function NewsImage({
  src,
  alt,
  className,
  index,
}: {
  src: string;
  alt: string;
  className?: string;
  index: number;
}) {
  const [current, setCurrent] = useState(src);

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={current}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        const fallback = FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}

export default function HomeLatestNews({ posts = [] }: Props) {
  const items = toNewsItems(posts);

  return (
    <section className="home-section home-news" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <ScrollReveal variant="clip-up" spring style={{ textAlign: "center", marginBottom: 48 }}>
          <HomeSectionBadge label={homeNewsSection.badge} align="center" />
          <h2 className="home-news-title">
            {homeNewsSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeNewsSection.titleHighlight}</span>
            {homeNewsSection.titleMid}
          </h2>
        </ScrollReveal>

        <ScrollStagger className="home-news-grid" stagger={0.12}>
          {items.map((item, i) =>
            item.featured ? (
              <ScrollStaggerItem key={item.id} variant="soft-pop">
                <Link
                  href={`/blogs/${item.slug}`}
                  className="home-news-card home-news-card-featured home-animate-card"
                >
                  <NewsImage src={item.imageUrl} alt={item.title} index={i} />
                  <div className="home-news-featured-overlay">
                    <div className="home-news-featured-top">
                      <div className="home-news-author">
                        <span className="home-news-author-dot" />
                        <div>
                          <div className="home-news-author-name">{homeNewsSection.author}</div>
                          <div className="home-news-author-role">{homeNewsSection.authorRole}</div>
                        </div>
                      </div>
                      <span className="home-news-tag light">{item.category}</span>
                    </div>
                    <div className="home-news-featured-bottom">
                      <div className="home-news-date">{formatNewsDate(item.publishedAt)}</div>
                      <h3 className="home-news-card-title light">{item.title}</h3>
                      <span className="home-news-featured-cta">Read article →</span>
                    </div>
                  </div>
                </Link>
              </ScrollStaggerItem>
            ) : (
              <ScrollStaggerItem key={item.id} variant={i === 0 ? "slide-blur" : "rise-scale"}>
                <Link href={`/blogs/${item.slug}`} className="home-news-card home-news-card-side home-animate-card">
                  <div className="home-news-side-media">
                    <NewsImage src={item.imageUrl} alt={item.title} className="home-news-thumb" index={i} />
                  </div>
                  <div className="home-news-card-body">
                    <div className="home-news-author home-news-author-compact">
                      <span className="home-news-author-dot dark" />
                      <div>
                        <div className="home-news-author-name dark">{homeNewsSection.author}</div>
                        <div className="home-news-author-role dark">{homeNewsSection.authorRole}</div>
                      </div>
                    </div>
                    <div className="home-news-date dark">{formatNewsDate(item.publishedAt)}</div>
                    <h3 className="home-news-card-title">{item.title}</h3>
                    <span className="home-news-tag">{item.category}</span>
                  </div>
                </Link>
              </ScrollStaggerItem>
            ),
          )}
        </ScrollStagger>

        <ScrollReveal variant="fade-up" delay={0.15} style={{ textAlign: "center", marginTop: 40 }}>
          <Link href="/blogs" className="home-btn-outline-pill">
            View All Articles
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
