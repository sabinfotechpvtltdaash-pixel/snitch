import { ArrowUpRight } from "lucide-react";
import Container from "../layout/Container";
import SectionHeading from "../layout/SectionHeading";
import Button from "../shared/Button";
import ImageReveal from "../shared/ImageReveal";
import ScrollReveal from "../shared/ScrollReveal";
import { lookbookImages } from "../../data/collections";

const imageLayout = {
  tall: "md:row-span-2 md:aspect-auto",
  regular: "aspect-[4/4.7]",
  wide: "md:col-span-2 aspect-[16/8]",
};

const lookbookCaptions = [
  "Soft drapes, considered details",
  "Textile stories in every shade",
  "Crafted for graceful expression",
  "Colour, comfort, and character",
];

export default function LookbookPreview() {
  return (
    <section className="bg-cream py-24 sm:py-28 lg:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="The Lookbook"
            title="A closer look at quiet elegance."
            description="An editorial glimpse into textiles, tones, textures, and the spirit of contemporary ethnic dressing."
          />

          <ScrollReveal delay={0.15}>
            <Button href="/lookbook" variant="secondary">
              View Lookbook
            </Button>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid auto-rows-[180px] gap-4 sm:auto-rows-[240px] sm:gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {lookbookImages.map((item, index) => (
            <ScrollReveal
              key={item.id}
              delay={index * 0.1}
              className={`group relative overflow-hidden rounded-2xl ${
                imageLayout[item.size]
              } ${index === 0 ? "lg:col-span-1" : ""}`}
            >
              <a
                href="/lookbook"
                aria-label={`Explore lookbook: ${item.alt}`}
                className="block h-full w-full"
              >
                <ImageReveal
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imageClassName="group-hover:scale-110"
                />

                <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                  <p className="max-w-48 font-display text-xl leading-tight sm:text-2xl">
                    {lookbookCaptions[index]}
                  </p>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/10 backdrop-blur-sm transition duration-300 group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}