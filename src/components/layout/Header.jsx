import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import Container from "./Container";
import Button from "../shared/Button";
import { companyDetails, navigation } from "../../data/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const headerStyle = isScrolled
    ? "border-b border-ink/10 bg-cream/95 py-4 shadow-[0_8px_30px_rgba(40,26,20,0.06)] backdrop-blur-lg"
    : "border-b border-ink/10 bg-cream/95 py-4 shadow-[0_8px_30px_rgba(40,26,20,0.06)] backdrop-blur-lg";
    // : "bg-transparent py-6";

  const textStyle = isScrolled ? "text-ink" :"text-ink" 
//   "text-white"
  ;
  const mutedTextStyle = isScrolled
    ? "text-ink/70 hover:text-clay" : "text-ink/70 hover:text-clay";
    // : "text-white/80 hover:text-white";

  return (
    <header
    //   className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${headerStyle}`}
    className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${headerStyle}`}
    >
      <Container className="flex items-center justify-between">
        <a href="/" className={`group relative z-50 flex flex-col ${textStyle}`}>
          <span className="font-display text-2xl leading-none font-semibold tracking-[-0.04em] sm:text-3xl">
            Snitch
          </span>
          <span className="mt-1 text-[8px] font-bold tracking-[0.28em] uppercase">
            Textiles
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary navigation">
          {navigation.map((item) => {
            const isDropdownOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className={`flex items-center gap-1 text-[10px] font-bold tracking-[0.13em] uppercase transition-colors duration-300 ${mutedTextStyle}`}
                  onFocus={() => item.dropdown && setOpenDropdown(item.label)}
                >
                  {item.label}

                  {item.dropdown && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>

                <AnimatePresence>
                  {item.dropdown && isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.22 }}
                      className="absolute top-full left-1/2 mt-5 w-80 -translate-x-1/2 rounded-2xl border border-ink/10 bg-cream p-2 shadow-xl"
                    >
                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem.title}
                          href={dropdownItem.href}
                          className="group block rounded-xl p-4 transition-colors hover:bg-sand/60"
                        >
                          <p className="font-display text-lg text-ink">
                            {dropdownItem.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-muted">
                            {dropdownItem.description}
                          </p>
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="relative z-50 hidden xl:block">
          <Button
            href={`https://wa.me/${companyDetails.whatsapp}`}
            target="_blank"
            variant={isScrolled ? "primary" : "light"}
            className="px-5 py-3 text-[10px]"
          >
            Enquire Now
          </Button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((current) => !current)}
          className={`relative z-50 flex h-11 w-11 items-center justify-center rounded-full border transition xl:hidden ${
            isScrolled
              ? "border-ink/15 text-ink":"border-ink/15 text-ink"
            //   : "border-white/30 text-white"
          }`}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex min-h-screen flex-col bg-ink px-6 pt-28 pb-8 text-white sm:px-10"
          >
            <div className="flex flex-1 flex-col justify-center">
              <nav className="flex flex-col" aria-label="Mobile navigation">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.06 }}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-white/15 py-5 font-display text-3xl transition-colors hover:text-gold sm:text-4xl"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="border-t border-white/15 pt-7">
              <p className="text-[10px] font-bold tracking-[0.18em] text-white/50 uppercase">
                {companyDetails.location}
              </p>

              <a
                href={`mailto:${companyDetails.email}`}
                className="mt-3 block text-sm text-white/80"
              >
                {companyDetails.email}
              </a>

              <Button
                href="/contact"
                variant="light"
                className="mt-7 w-full"
                showArrow={false}
                onClick={() => setMobileOpen(false)}
              >
                Send an Enquiry
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}