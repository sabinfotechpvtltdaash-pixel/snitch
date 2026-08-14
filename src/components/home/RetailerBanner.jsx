import { Check } from "lucide-react";
import { motion } from "motion/react";
import Container from "../layout/Container";
import Button from "../shared/Button";
import ScrollReveal from "../shared/ScrollReveal";

const retailerImage =
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=85";

const retailerPoints = [
  "Cotton sarees and dress materials",
  "Ethnic fabric assortment",
  "Catalogue and partnership enquiries",
];

export default function RetailerBanner() {
  return (
    <section id="enquiry" className="bg-cream py-8 sm:py-10 lg:py-12">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink">
          <motion.img
            src={retailerImage}
            alt="Textile retail partnership"
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/40" />

          <div className="relative z-10 px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
            <ScrollReveal>
              <p className="text-[10px] font-bold tracking-[0.24em] text-gold uppercase">
                For Retailers & Buyers
              </p>

              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl">
                Partner with Snitch Textiles.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                Looking for cotton sarees, dress materials, or ethnic fabrics
                for your retail assortment? Begin the conversation with our
                team.
              </p>
            </ScrollReveal>

            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
              {retailerPoints.map((point, index) => (
                <ScrollReveal key={point} delay={0.12 + index * 0.1}>
                  <div className="flex items-center gap-3 text-sm text-white/85">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {point}
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.45}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="/retailers" variant="light">
                  Partner With Us
                </Button>

                <Button href="/contact" variant="secondary" className="border-white/50 text-white hover:border-white">
                  Request Catalogue
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}