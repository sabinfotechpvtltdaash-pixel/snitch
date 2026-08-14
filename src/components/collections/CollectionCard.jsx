import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import ImageReveal from "../shared/ImageReveal";

export default function CollectionCard({
  item,
  onClick,
  featured = false,
  className = "",
}) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group overflow-hidden rounded-2xl bg-white shadow-[0_10px_35px_rgba(40,26,20,0.06)] ${className}`}
    >
    <button
  type="button"
  onClick={() => onClick?.(item)}
  className="group block w-full cursor-pointer overflow-hidden bg-transparent p-0 text-left"
  aria-label={`View ${item.title}`}
>
  <ImageReveal
    src={item.image}
    alt={item.imageAlt || item.title}
    overlay
    className={featured ? "aspect-[4/5]" : "aspect-[4/4.6]"}
    imageClassName="h-full w-full object-cover"
  />
</button>

      <div className="p-6 sm:p-7">
        {item.eyebrow && (
          <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-clay uppercase">
            {item.eyebrow}
          </p>
        )}

        <h3 className="font-display text-3xl leading-tight text-ink">
          {item.title}
        </h3>

        {item.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
            {item.description}
          </p>
        )}

        {item.tags?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-sand/60 px-3 py-1 text-[10px] font-bold tracking-[0.1em] text-ink uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => onClick?.(item)}
          className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-ink uppercase transition-colors duration-300 hover:text-clay"
        >
          View Details
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </motion.article>
  );
}