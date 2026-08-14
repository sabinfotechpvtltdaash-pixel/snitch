import { Check } from "lucide-react";
import Container from "../components/layout/Container";
import SectionHeading from "../components/layout/SectionHeading";
import Button from "../components/shared/Button";
import ImageReveal from "../components/shared/ImageReveal";
import ScrollReveal from "../components/shared/ScrollReveal";

const values = [
  {
    number: "01",
    title: "Textile-led",
    text: "A focused offering in cotton sarees, dress materials, and related ethnic fabrics.",
  },
  {
    number: "02",
    title: "Thoughtfully selected",
    text: "Collections presented around comfort, visual character, and versatile Indian dressing.",
  },
  {
    number: "03",
    title: "Business ready",
    text: "A clear point of contact for retail buyers, wholesale enquiries, and catalogue requests.",
  },
];

const aboutImage =
  "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1500&q=85";

export default function About() {
  return (
    <main className="bg-cream pt-32">
      <section className="pb-24 pt-16 sm:pb-28 lg:pb-36">
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <SectionHeading
              eyebrow="About Snitch Textiles"
              title="Textiles rooted in everyday Indian elegance."
              description="Snitch Textiles Private Limited is an active private company based in Mumbai, India, specializing in the manufacturing and trading of women’s ethnic wear and fabrics."
            />

            <ScrollReveal direction="left" delay={0.15}>
              <p className="max-w-md border-l border-gold pl-5 text-base leading-7 text-muted">
                We focus particularly on cotton sarees, dress materials, and
                related textiles—presented for contemporary wardrobes and
                considered retail collections.
              </p>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="overflow-hidden bg-sand/45 py-10 sm:py-14">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <ScrollReveal direction="right">
              <ImageReveal
                src={aboutImage}
                alt="Indian ethnic fashion and textile detail"
                className="aspect-[4/4.8] overflow-hidden rounded-2xl"
                priority
              />
            </ScrollReveal>

            <div>
              <SectionHeading
                eyebrow="Our Perspective"
                title="Fabric is the beginning of every beautiful story."
              />

              <ScrollReveal delay={0.12}>
                <p className="mt-6 max-w-xl leading-7 text-muted">
                  From the graceful drape of cotton sarees to the possibilities
                  held in every dress material, our focus is on textiles that
                  feel relevant, expressive, and easy to bring into everyday
                  ethnic dressing.
                </p>
              </ScrollReveal>

              <div className="mt-8 space-y-4">
                {[
                  "Cotton-led ethnic textile offerings",
                  "Women’s sarees and dress-material directions",
                  "Retail and wholesale enquiry support",
                ].map((item, index) => (
                  <ScrollReveal key={item} delay={0.18 + index * 0.1}>
                    <div className="flex items-center gap-3 text-sm text-ink">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-ink">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {item}
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={0.48}>
                <Button href="/collections" className="mt-10">
                  Explore Collections
                </Button>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28 lg:py-36">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What Shapes Our Offering"
            title="A considered textile point of view."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <ScrollReveal key={value.number} delay={index * 0.12}>
                <article className="h-full rounded-2xl border border-ink/10 bg-white p-7 sm:p-8">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-clay">
                    {value.number}
                  </p>

                  <h3 className="mt-8 font-display text-3xl text-ink">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-muted">
                    {value.text}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-center text-white sm:py-24">
        <Container>
          <ScrollReveal>
            <p className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
              Start a conversation
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
              Looking for textiles for your next collection?
            </h2>
            <Button href="/contact" variant="light" className="mt-8">
              Contact Our Team
            </Button>
          </ScrollReveal>
        </Container>
      </section>
    </main>
  );
}