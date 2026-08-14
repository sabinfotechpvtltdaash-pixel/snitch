import Container from "../layout/Container";
import SectionHeading from "../layout/SectionHeading";
import Button from "../shared/Button";
import ImageReveal from "../shared/ImageReveal";
import ScrollReveal from "../shared/ScrollReveal";

const storyImage =
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1500&q=85";

const values = [
  {
    label: "Mumbai Based",
    text: "Rooted in one of India’s most dynamic textile and fashion centres.",
  },
  {
    label: "Ethnic Focus",
    text: "A considered offering shaped around women’s ethnic wear and fabrics.",
  },
  {
    label: "Trade Ready",
    text: "Created to support retail enquiries and wholesale requirements.",
  },
];

export default function CraftStory() {
  return (
    <section className="overflow-hidden bg-sand/45 py-24 sm:py-28 lg:py-36">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <ScrollReveal direction="right">
            <div className="relative">
              <ImageReveal
                src={storyImage}
                alt="Close-up detail of natural textile fabric"
                className="aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/6]"
                priority
              />

              <div className="absolute right-0 bottom-0 max-w-56 translate-x-2 translate-y-2 rounded-tl-2xl bg-ink p-5 text-white sm:-translate-x-5 sm:-translate-y-5 sm:p-6">
                <p className="font-display text-3xl italic text-gold">Texture tells</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.15em] text-white/70 uppercase">
                  a lasting story
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <SectionHeading
              eyebrow="Our Approach"
              title="A thoughtful expression of Indian textiles."
              description="Snitch Textiles Private Limited is an active private company based in Mumbai, specializing in women’s ethnic wear and fabrics—particularly cotton sarees, dress materials, and related textiles."
            />

            <ScrollReveal delay={0.12}>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted">
                Our collections are presented with a focus on comfort, visual
                character, and the versatile needs of contemporary ethnicwear.
              </p>
            </ScrollReveal>

            <div className="mt-9 divide-y divide-ink/10 border-y border-ink/10">
              {values.map((value, index) => (
                <ScrollReveal key={value.label} delay={0.16 + index * 0.1}>
                  <div className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-5">
                    <p className="text-[11px] font-bold tracking-[0.16em] text-clay uppercase">
                      {value.label}
                    </p>
                    <p className="text-sm leading-6 text-muted">{value.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.45}>
              <Button href="/about" variant="secondary" className="mt-9">
                Know Our Story
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}