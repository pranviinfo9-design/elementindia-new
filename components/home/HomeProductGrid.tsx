"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import ScrollReveal, { ScrollStagger, ScrollStaggerItem } from "@/components/motion/ScrollReveal";
import { catalogItemToProductCard } from "@/lib/map-product-card";
import { formatProductPrice } from "@/lib/format-product-price";
import { homeProductsSection } from "@/lib/content/home-sections";
import type { ProductItem } from "@/lib/catalog-types";

type Props = {
  products: ProductItem[];
};

export default function HomeProductGrid({ products }: Props) {
  const { addToCart } = useCart();
  const cards = products.slice(0, 4).map(catalogItemToProductCard);

  return (
    <section className="home-section home-products" style={{ background: "var(--cam-bg-soft)", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <ScrollReveal variant="clip-up" spring className="home-products-header">
          <h2 className="home-products-title">
            {homeProductsSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeProductsSection.titleHighlight}</span>{" "}
            {homeProductsSection.titleSuffix}
          </h2>
          <p className="home-products-desc">{homeProductsSection.description}</p>
        </ScrollReveal>

        {cards.length === 0 ? (
          <div className="home-products-empty">
            <p>Products you add in the dashboard will appear here automatically.</p>
            <Link href="/products" className="home-btn-gradient" style={{ marginTop: 20 }}>
              Browse Products
            </Link>
          </div>
        ) : (
          <ScrollStagger className="home-products-grid" stagger={0.1}>
            {cards.map((product, i) => {
              const priceLabel = formatProductPrice(product.price);
              const oldPriceLabel = product.oldPrice ? formatProductPrice(product.oldPrice) : null;
              const detailHref = `/products/${encodeURIComponent(String(product.id))}`;

              return (
                <ScrollStaggerItem
                  key={product.id}
                  className="home-products-grid-item"
                  variant={(["rise-scale", "soft-pop", "slide-blur", "rotate-in"] as const)[i % 4]}
                >
                  <article className="home-product-card home-animate-card">
                    <Link href={detailHref} className="home-product-media" aria-label={product.name}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={product.img} alt={product.name} loading="lazy" />
                    </Link>

                    <div className="home-product-body">
                      <div className="home-product-meta">
                        <Link href={detailHref} className="home-product-name">
                          {product.name}
                        </Link>
                        <div className="home-product-price-block">
                          {oldPriceLabel ? (
                            <span className="home-product-old-price">{oldPriceLabel}</span>
                          ) : null}
                          <span className="home-product-price">{priceLabel ?? "On request"}</span>
                        </div>
                      </div>

                      <div className="home-product-actions">
                        <button
                          type="button"
                          className="home-product-cart-btn"
                          onClick={() => addToCart(product)}
                        >
                          Add To Cart
                        </button>
                      </div>
                    </div>
                  </article>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStagger>
        )}
      </div>
    </section>
  );
}
