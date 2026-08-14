import { Check, FileText, Handshake, Layers3 } from "lucide-react";
import Container from "../components/layout/Container";
import SectionHeading from "../components/layout/SectionHeading";
import EnquiryForm from "../components/shared/EnquiryForm";
import ImageReveal from "../components/shared/ImageReveal";
import ScrollReveal from "../components/shared/ScrollReveal";

const retailerImage =
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=85";

const partnershipPoints = [
  {
    icon: Layers3,
    title: "Focused Product Range",
    text: "Explore cotton sarees, dress materials, and ethnic fabric directions for your assortment.",
  },
  {
    icon: FileText,
    title: "Catalogue Enquiries",
    text: "Start with your category interest and product requirement through a clear enquiry process.",
  },
  {
    icon: Handshake,
    title: "Business Conversation",
    text: "Connect with the team for retailer, buyer, and wholesale-related discussions.",
  },
];

export default function Retailers() {
  return (
    <main className="bg-cream pt-32">
      <section className="pb-24 pt-16 sm:pb-28 lg:pb-36">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="For Retailers & Buyers"
                title="Build your next textile assortment with us."
                description="Snitch Textiles offers a focused starting point for retailers and buyers interested in women’s ethnic wear and fabrics."
              />

              <ScrollReveal delay={0.12}>
                <p className="mt-6 max-w-xl leading-7 text-muted">
                  Tell us what you are looking for—from cotton sarees and
                  dress materials to ethnic fabrics—and our team can guide the
                  next conversation.
                </p>
              </ScrollReveal>

              <div className="mt-9 space-y-4">
                {[
                  "Cotton saree collection enquiries",
                  "Dress-material sourcing interest",
                  "Ethnic textile and catalogue requests",
                ].map((point, index) => (
                  <ScrollReveal key={point} delay={0.2 + index * 0.1}>
                    <div className="flex items-center gap-3 text-sm text-ink">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {point}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <ScrollReveal direction="left">
              <ImageReveal
                src={retailerImage}
                alt="Retail partnership and textile selection"
                className="aspect-[4/4.8] overflow-hidden rounded-2xl"
                priority
              />
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-sand/50 py-24 sm:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="How We Can Help"
            title="A clear starting point for buyers."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {partnershipPoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <ScrollReveal key={point.title} delay={index * 0.12}>
                  <article className="h-full rounded-2xl bg-white p-7 shadow-[0_10px_35px_rgba(40,26,20,0.05)] sm:p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-clay">
                      <Icon size={21} strokeWidth={1.7} />
                    </span>

                    <h2 className="mt-7 font-display text-3xl text-ink">
                      {point.title}
                    </h2>

                    <p className="mt-4 text-sm leading-6 text-muted">
                      {point.text}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-24 text-white sm:py-28 lg:py-36">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                light
                eyebrow="Start an Enquiry"
                title="Tell us what your store is looking for."
                description="Share your contact details and area of interest. This demo form can be connected to email or a CRM after the frontend is complete."
              />
            </div>

            <ScrollReveal direction="left">
              <EnquiryForm dark />
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </main>
  );
}