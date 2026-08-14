import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const variants = {
  primary:
    "bg-ink text-white hover:bg-clay focus-visible:ring-clay",
  secondary:
    "border border-ink bg-transparent text-ink hover:bg-ink hover:text-white focus-visible:ring-ink",
  light:
    "bg-white text-ink hover:bg-gold hover:text-white focus-visible:ring-white",
  gold:
    "bg-gold text-white hover:bg-clay focus-visible:ring-gold",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  showArrow = true,
  className = "",
  type = "button",
  target,
}) {
  const commonClasses = `
    inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5
    text-xs font-bold tracking-[0.14em] uppercase transition-colors duration-300
    focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none
    ${variants[variant]} ${className}
  `;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          size={16}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2 },
  };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        target={target}
        className={`group ${commonClasses}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      className={`group ${commonClasses}`}
    >
      {content}
    </motion.button>
  );
}