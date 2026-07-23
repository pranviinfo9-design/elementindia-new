import Link from "next/link";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import { homeNewsFallback, homeNewsSection } from "@/lib/content/home-sections";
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

function formatNewsDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    .toUpperCase()
    .replace(",", ",");
}

function toNewsItems(posts: BlogPost[]): NewsItem[] {
  if (posts.length === 0) return homeNewsFallback;

  return posts.slice(0, 3).map((post, index) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    category: post.category?.toUpperCase() || "NEWS",
    imageUrl: post.imageUrl,
    publishedAt: post.publishedAt,
    featured: index === 1,
  }));
}

export default function HomeLatestNews({ posts = [] }: Props) {
  const items = toNewsItems(posts);

  return (
    <section className="home-section home-news" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <HomeSectionBadge label={homeNewsSection.badge} align="center" />
          <h2 className="home-news-title">
            {homeNewsSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeNewsSection.titleHighlight}</span>
            {homeNewsSection.titleMid}
          </h2>
        </div>

        <div className="home-news-grid">
          {items.map((item) =>
            item.featured ? (
              <Link key={item.id} href={`/blogs/${item.slug}`} className="home-news-card home-news-card-featured home-animate-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.imageUrl} alt={item.title} />
                <div className="home-news-featured-overlay">
                  <div className="home-news-author">
                    <span className="home-news-author-dot" />
                    <div>
                      <div className="home-news-author-name">{homeNewsSection.author}</div>
                      <div className="home-news-author-role">{homeNewsSection.authorRole}</div>
                    </div>
                  </div>
                  <div>
                    <div className="home-news-date">{formatNewsDate(item.publishedAt)}</div>
                    <h3 className="home-news-card-title light">{item.title}</h3>
                    <span className="home-news-tag light">{item.category}</span>
                  </div>
                </div>
              </Link>
            ) : (
              <Link key={item.id} href={`/blogs/${item.slug}`} className="home-news-card home-animate-card">
                <div className="home-news-author">
                  <span className="home-news-author-dot dark" />
                  <div>
                    <div className="home-news-author-name dark">{homeNewsSection.author}</div>
                    <div className="home-news-author-role dark">{homeNewsSection.authorRole}</div>
                  </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.imageUrl} alt={item.title} className="home-news-thumb" />
                <div className="home-news-card-body">
                  <div className="home-news-date dark">{formatNewsDate(item.publishedAt)}</div>
                  <h3 className="home-news-card-title">{item.title}</h3>
                  <span className="home-news-tag">{item.category}</span>
                </div>
              </Link>
            ),
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Link href="/blogs" className="home-btn-outline-pill">
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
