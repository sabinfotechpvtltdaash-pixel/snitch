import { motion } from "motion/react";

const filters = [
  { id: "all", label: "All Collections" },
  { id: "cotton-sarees", label: "Cotton Sarees" },
  { id: "dress-materials", label: "Dress Materials" },
  { id: "ethnic-fabrics", label: "Ethnic Fabrics" },
];

export default function CollectionFilter({
  activeFilter = "all",
  onChange,
  className = "",
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-1 gap-y-2 rounded-2xl bg-sand/50 p-2 ${className}`}
      role="tablist"
      aria-label="Filter collections"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange?.(filter.id)}
            role="tab"
            aria-selected={isActive}
            className={`relative rounded-xl px-4 py-3 text-[11px] font-bold tracking-[0.12em] uppercase transition-colors duration-300 sm:px-5 ${
              isActive ? "text-white" : "text-muted hover:text-ink"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="collection-filter-pill"
                className="absolute inset-0 -z-0 rounded-xl bg-ink shadow-sm"
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 30,
                }}
              />
            )}

            <span className="relative z-10">{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}