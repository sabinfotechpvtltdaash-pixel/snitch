import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Container from "../layout/Container";
import SectionHeading from "../layout/SectionHeading";
import Button from "../shared/Button";
import { fabricFeatures } from "../../data/collections";

export default function FabricFeature() {
  const [activeId, setActiveId] = useState(fabricFeatures[0].id);

  const activeFeature = fabricFeatures.find((feature) => feature.id === activeId);

  return (
    <section className="overflow-hidden bg-ink py-24 text-white sm:py-28 lg:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              light
              eyebrow="The Fabric Edit"
              title="Made to be felt, designed to be remembered."
              description="Explore the qualities that shape our textile offering—from breathable comfort to pattern-led character."
            />

            <div
              className="mt-10 border-t border-white/15"
              role="tablist"
              aria-label="Fabric features"
            >
              {fabricFeatures.map((feature, index) => {
                const isActive = feature.id === activeId;

                return (
                  <button
                    key={feature.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(feature.id)}
                    className="group flex w-full items-center justify-between border-b border-white/15 py-5 text-left"
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`text-[10px] font-bold tracking-[0.14em] ${
                          isActive ? "text-gold" : "text-white/40"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <span
                        className={`font-display text-2xl transition-colors sm:text-3xl ${
                          isActive ? "text-white" : "text-white/55 group-hover:text-white"
                        }`}
                      >
                        {feature.label}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={18}
                      className={`transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 -translate-y-0 text-gold"
                          : "translate-x-[-5px] translate-y-[5px] text-white/35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <Button href="/fabrics" variant="light" className="mt-9">
              Explore Fabrics
            </Button>
          </div>

          <div className="relative min-h-[500px] overflow-hidden rounded-2xl sm:min-h-[600px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={activeFeature.image}
                  alt={activeFeature.label}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent" />

                <div className="absolute right-0 bottom-0 left-0 p-7 sm:p-10">
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.55 }}
                    className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase"
                  >
                    {activeFeature.label}
                  </motion.p>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28, duration: 0.6 }}
                    className="mt-3 max-w-lg font-display text-3xl leading-tight sm:text-4xl"
                  >
                    {activeFeature.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.36, duration: 0.6 }}
                    className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7"
                  >
                    {activeFeature.description}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}