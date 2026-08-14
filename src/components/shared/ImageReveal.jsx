import { motion } from "motion/react";

export default function ImageReveal({
  src,
  alt,
  className = "",
  imageClassName = "",
  overlay = true,
  priority = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative h-full w-full overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ scale: 1.05 }}
        className={`h-full w-full object-cover ${imageClassName}`}
      />

      {overlay && (
        <div
          className="
            pointer-events-none
            absolute inset-0
            bg-linear-to-t
            from-ink/30
            via-transparent
            to-transparent
            opacity-70
            transition-opacity
            duration-500
            group-hover:opacity-40
          "
        />
      )}
    </motion.div>
  );
}