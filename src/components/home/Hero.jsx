import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import Container from "../layout/Container";
import Button from "../shared/Button";

const heroImage =
  "https://images.unsplash.com/photo-1610189012907-5f1b7e0db48e?auto=format&fit=crop&w=2200&q=90";

const titleWords = ["Woven", "for", "Everyday", "Grace."];

export default function Hero() {
  return (
    <section className="relative min-h-[760px] overflow-hidden bg-ink text-white lg:min-h-screen">
      <motion.img
        src={heroImage}
        alt="Elegant Indian ethnic fashion"
        className="absolute inset-0 h-full w-full object-cover object-center"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/55 to-ink/20" />
      <div className="absolute inset-0 bg-linear-to-t from-ink/55 via-transparent to-transparent" />

      <Container className="relative z-10 flex min-h-[760px] items-end pb-24 lg:min-h-screen lg:pb-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.75 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-9 bg-gold" />
            <p className="text-[10px] font-bold tracking-[0.26em] text-gold uppercase sm:text-xs">
              Mumbai · India
            </p>
          </motion.div>

          <h1 className="font-display text-5xl leading-[0.98] font-semibold tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-8xl">
            {titleWords.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 60, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.45 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-[0.22em] inline-block last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="mt-7 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8"
          >
            Cotton sarees, dress materials, and ethnic fabrics selected for
            modern Indian wardrobes and thoughtful retail collections.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.75 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button href="#collections" variant="light">
              Explore Collections
            </Button>

            <Button href="#enquiry" variant="secondary">
              Enquire Now
            </Button>
          </motion.div>
        </div>
      </Container>

      <motion.a
        href="#collections"
        aria-label="Scroll to collections"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.7 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-bold tracking-[0.2em] text-white/75 uppercase lg:flex"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute right-5 bottom-7 hidden origin-bottom-right text-[10px] font-bold tracking-[0.18em] text-white/65 uppercase lg:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Snitch Textiles Private Limited
      </motion.p>
    </section>
  );
}