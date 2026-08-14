import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import Container from "../components/layout/Container";
import SectionHeading from "../components/layout/SectionHeading";
import Button from "../components/shared/Button";
import ImageReveal from "../components/shared/ImageReveal";
import ScrollReveal from "../components/shared/ScrollReveal";
import { lookbookImages } from "../data/collections";

const layoutClasses = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
];

const captions = [
  "A celebration of graceful drape.",
  "Textile stories in every tone.",
  "Details that make a difference.",
  "Modern expressions of ethnic elegance.",
];

export default function Lookbook() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") setSelectedImage(null);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <main className="bg-cream pt-32">
      <section className="pb-16 pt-16 sm:pb-20">
        <Container>
          <SectionHeading
            eyebrow="The Snitch Lookbook"
            title="Colour, texture, and a quiet sense of occasion."
            description="A visual journal of the textiles and style directions that inspire our approach to women’s ethnic wear."
          />
        </Container>
      </section>

      <section className="pb-24 sm:pb-28 lg:pb-36">
        <Container>
          <div className="grid auto-rows-[240px] gap-4 sm:auto-rows-[320px] sm:gap-6 md:grid-cols-3">
            {lookbookImages.map((item, index) => (
              <ScrollReveal
                key={item.id}
                delay={index * 0.1}
                className={`group relative overflow-hidden rounded-2xl ${layoutClasses[index]}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage({ ...item, caption: captions[index] })}
                  className="h-full w-full cursor-pointer text-left"
                  aria-label={`Open lookbook image: ${captions[index]}`}
                >
                  <ImageReveal
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full"
                  />

                  <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-5 p-5 text-white sm:p-7">
                    <p className="max-w-sm font-display text-2xl leading-tight sm:text-3xl">
                      {captions[index]}
                    </p>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/10 backdrop-blur-sm transition duration-300 group-hover:bg-white group-hover:text-ink">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-center text-white sm:py-24">
        <Container>
          <ScrollReveal>
            <p className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
              Discover the collection
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
              Looking for a textile direction that feels right for your store?
            </h2>
            <Button href="/contact" variant="light" className="mt-8">
              Request a Catalogue
            </Button>
          </ScrollReveal>
        </Container>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedImage(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl"
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.alt}
                className="max-h-[80vh] w-full object-contain"
              />

              <div className="absolute right-0 bottom-0 left-0 bg-linear-to-t from-black/80 to-transparent p-6 pt-20 text-white sm:p-8">
                <p className="font-display text-2xl sm:text-3xl">
                  {selectedImage.caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-lg transition hover:bg-gold"
              >
                <X size={19} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}