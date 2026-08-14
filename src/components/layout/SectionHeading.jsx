import { motion } from "motion/react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}) {
  const alignment =
    align === "center"
      ? "mx-auto items-center text-center"
      : "items-start text-left";

  const textColour = light ? "text-white" : "text-ink";
  const descriptionColour = light ? "text-white/70" : "text-muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex max-w-2xl flex-col ${alignment} ${className}`}
    >
      {eyebrow && (
        <div className="mb-4 flex items-center gap-3">
          <span
            className={`h-px w-8 ${light ? "bg-gold" : "bg-clay"}`}
          />
          <p
            className={`text-[11px] font-bold tracking-[0.22em] uppercase ${
              light ? "text-gold" : "text-clay"
            }`}
          >
            {eyebrow}
          </p>
        </div>
      )}

      <h2
        className={`font-display text-4xl leading-[1.1] font-semibold sm:text-5xl lg:text-6xl ${textColour}`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-xl text-base leading-7 sm:text-lg ${descriptionColour}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}