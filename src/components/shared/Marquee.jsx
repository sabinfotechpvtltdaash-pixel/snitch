import { motion } from "motion/react";

export default function Marquee({
  items = [],
  speed = 26,
  className = "",
  light = false,
}) {
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`overflow-hidden py-4 sm:py-5 ${
        light ? "bg-cream text-ink" : "bg-ink text-cream"
      } ${className}`}
    >
      <motion.div
        className="flex w-max items-center whitespace-nowrap"
        animate={{ x: ["0%", "-25%"] }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {repeatedItems.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-center gap-5 px-5 sm:gap-7 sm:px-7"
          >
            <span className="text-[11px] font-bold tracking-[0.24em] uppercase sm:text-xs">
              {item}
            </span>

            <span
              className={`h-1.5 w-1.5 rounded-full ${
                light ? "bg-clay" : "bg-gold"
              }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}