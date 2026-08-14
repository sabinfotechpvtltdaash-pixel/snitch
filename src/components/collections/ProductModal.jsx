import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import Button from "../shared/Button";

export default function ProductModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;

    function handleEscape(event) {
      if (event.key === "Escape") onClose?.();
    }

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end bg-ink/70 p-3 backdrop-blur-sm sm:items-center sm:justify-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose?.();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-cream shadow-2xl md:grid-cols-2"
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition hover:bg-ink hover:text-white"
            >
              <X size={19} />
            </button>

            <div className="min-h-80 overflow-hidden md:min-h-full">
              <img
                src={item.image}
                alt={item.imageAlt || item.title}
                className="h-full min-h-80 w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-[10px] font-bold tracking-[0.2em] text-clay uppercase">
                {item.category || item.eyebrow || "Snitch Textiles Collection"}
              </p>

              <h2
                id="product-modal-title"
                className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-5xl"
              >
                {item.title}
              </h2>

              <p className="mt-5 text-base leading-7 text-muted">
                {item.description}
              </p>

              {item.tags?.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-sand px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-ink uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/contact">Request Catalogue</Button>

                <Button variant="secondary" onClick={onClose} showArrow={false}>
                  Continue Exploring
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}