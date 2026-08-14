import { ArrowUpRight } from "lucide-react";
import Container from "../components/layout/Container";
import SectionHeading from "../components/layout/SectionHeading";
import Button from "../components/shared/Button";
import ImageReveal from "../components/shared/ImageReveal";
import ScrollReveal from "../components/shared/ScrollReveal";
import { fabricFeatures } from "../data/collections";

const fabricHeroImage =
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=2200&q=85";

export default function Fabrics() {
  return (
    <main className="bg-cream pt-24">
      <section className="relative min-h-[540px] overflow-hidden sm:min-h-[620px]">
        <img
          src={fabricHeroImage}
          alt="Detailed natural fabric texture"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/60 to-ink/20" />

        <Container className="relative z-10 flex min-h-[540px] items-end pb-16 sm:min-h-[620px] sm:pb-20">
          <ScrollReveal>
            <div className="max-w-2xl text-white">
              <p className="text-[10px] font-bold tracking-[0.24em] text-gold uppercase">
                Fabric Journal
              </p>

              <h1 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                The beauty begins with the fabric.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                Explore the quality, texture, pattern, and everyday comfort
                that guide our ethnic textile offering.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <section className="py-24 sm:py-28 lg:py-36">
        <Container>
          <SectionHeading
            eyebrow="What We Look For"
            title="Material qualities that shape the collection."
            description="Each fabric direction is presented around the qualities that matter to contemporary ethnicwear—comfort, visual appeal, versatility, and retail relevance."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {fabricFeatures.map((feature, index) => (
              <ScrollReveal key={feature.id} delay={(index % 2) * 0.12}>
                <article className="group overflow-hidden rounded-2xl bg-white shadow-[0_10px_35px_rgba(40,26,20,0.06)]">
                  <ImageReveal
                    src={feature.image}
                    alt={feature.label}
                    className="aspect-[16/10]"
                  />

                  <div className="p-7 sm:p-8">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-clay uppercase">
                      0{index + 1}
                    </p>

                    <h2 className="mt-4 font-display text-3xl text-ink">
                      {feature.title}
                    </h2>

                    <p className="mt-4 text-sm leading-6 text-muted">
                      {feature.description}
                    </p>

                    <a
                      href="/contact"
                      className="mt-7 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-ink uppercase transition hover:text-clay"
                    >
                      Enquire about fabrics <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand/55 py-20 sm:py-24">
        <Container>
          <div className="grid gap-9 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-clay uppercase">
                For Retailers & Buyers
              </p>

              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">
                Find textiles that fit your next assortment.
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-muted">
                Contact our team for catalogue requests and product-related
                enquiries.
              </p>
            </div>

            <Button href="/contact">Start an Enquiry</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}