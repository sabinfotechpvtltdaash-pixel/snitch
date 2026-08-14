import { useState } from "react";
import Container from "../layout/Container";
import SectionHeading from "../layout/SectionHeading";
import CollectionCard from "../collections/CollectionCard";
import ProductModal from "../collections/ProductModal";
import ScrollReveal from "../shared/ScrollReveal";
import Button from "../shared/Button";
import { collections } from "../../data/collections";

export default function CollectionGrid() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section id="collections" className="bg-cream py-24 sm:py-28 lg:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Discover Our Range"
            title="Textiles that carry a story."
            description="Explore our considered selection of cotton sarees, dress materials, and ethnic fabrics for modern Indian dressing."
          />

          <ScrollReveal delay={0.15}>
            <Button href="/collections" variant="secondary">
              View All Collections
            </Button>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <ScrollReveal
              key={collection.id}
              delay={index * 0.12}
              className={index === 1 ? "md:mt-10 lg:mt-14" : ""}
            >
              <CollectionCard
                item={collection}
                featured
                onClick={setSelectedItem}
              />
            </ScrollReveal>
          ))}
        </div>
      </Container>

      <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}