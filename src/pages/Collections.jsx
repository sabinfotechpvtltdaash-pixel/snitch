import { useMemo, useState } from "react";
import Container from "../components/layout/Container";
import SectionHeading from "../components/layout/SectionHeading";
import CollectionCard from "../components/collections/CollectionCard";
import CollectionFilter from "../components/collections/CollectionFilter";
import ProductModal from "../components/collections/ProductModal";
import ScrollReveal from "../components/shared/ScrollReveal";
import Button from "../components/shared/Button";
import { products } from "../data/collections";

function getInitialFilter() {
  const category = new URLSearchParams(window.location.search).get("category");

  const allowedFilters = [
    "cotton-sarees",
    "dress-materials",
    "ethnic-fabrics",
  ];

  return allowedFilters.includes(category) ? category : "all";
}

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState(getInitialFilter);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;

    return products.filter((product) => product.categoryId === activeFilter);
  }, [activeFilter]);

  return (
    <main className="bg-cream pt-32">
      <section className="pb-20 pt-16 sm:pb-24 lg:pb-28">
        <Container>
          <SectionHeading
            eyebrow="Our Collections"
            title="Textiles for every expression of grace."
            description="Browse our cotton sarees, dress materials, and ethnic fabrics. Select a piece to view the textile direction and make an enquiry."
          />

          <ScrollReveal delay={0.15}>
            <CollectionFilter
              activeFilter={activeFilter}
              onChange={setActiveFilter}
              className="mt-10 w-full max-w-3xl"
            />
          </ScrollReveal>
        </Container>
      </section>

      <section className="pb-24 sm:pb-28 lg:pb-36">
        <Container>
          <p className="mb-7 text-[10px] font-bold tracking-[0.18em] text-muted uppercase">
            {filteredProducts.length} textile directions
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={(index % 3) * 0.1}>
                <CollectionCard item={product} onClick={setSelectedItem} />
              </ScrollReveal>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="rounded-2xl bg-sand/50 px-6 py-16 text-center">
              <p className="font-display text-3xl text-ink">
                No collection found.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className="mt-4 text-xs font-bold tracking-[0.15em] text-clay uppercase"
              >
                View all collections
              </button>
            </div>
          )}

          <ScrollReveal className="mt-16">
            <div className="flex flex-col items-start justify-between gap-7 rounded-2xl bg-sand/65 p-7 sm:p-10 lg:flex-row lg:items-center">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-clay uppercase">
                  Retail & Wholesale
                </p>
                <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
                  Need a catalogue for your store?
                </h2>
              </div>

              <Button href="/contact">Request Catalogue</Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </main>
  );
}