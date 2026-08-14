import {
  ArrowUpRight,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Container from "./Container";
import { companyDetails, navigation } from "../../data/navigation";

const collectionLinks = [
  { label: "Cotton Sarees", href: "/collections?category=cotton-sarees" },
  { label: "Dress Materials", href: "/collections?category=dress-materials" },
  { label: "Ethnic Fabrics", href: "/collections?category=ethnic-fabrics" },
];

export default function Footer() {
  return (
    <footer className="bg-ink pt-20 text-white sm:pt-24">
      <Container>
        <div className="grid gap-14 pb-16 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-10">
          <div>
            <a href="/" className="inline-flex flex-col">
              <span className="font-display text-4xl leading-none font-semibold tracking-[-0.04em]">
                Snitch
              </span>
              <span className="mt-1 text-[9px] font-bold tracking-[0.3em] text-gold uppercase">
                Textiles
              </span>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-6 text-white/65">
              Cotton sarees, dress materials, and ethnic fabrics for modern
              Indian wardrobes and considered retail collections.
            </p>

            <div className="mt-7 flex gap-3">
              <a
                href={companyDetails.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Snitch Textiles on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-gold hover:bg-gold hover:text-ink"
              >
<Camera size={17} />
              </a>

              <a
                href={`https://wa.me/${companyDetails.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Contact Snitch Textiles on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-gold hover:bg-gold hover:text-ink"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
              Explore
            </p>

            <ul className="mt-6 space-y-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
              Collections
            </p>

            <ul className="mt-6 space-y-3">
              {collectionLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
              Get in touch
            </p>

            <div className="mt-6 space-y-4 text-sm text-white/65">
              <a
                href={`mailto:${companyDetails.email}`}
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>{companyDetails.email}</span>
              </a>

              <a
                href={`tel:${companyDetails.phone.replace(/\s/g, "")}`}
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Phone size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>{companyDetails.phone}</span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>{companyDetails.location}</span>
              </div>
            </div>

            <a
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.15em] text-white uppercase transition hover:text-gold"
            >
              Start an enquiry <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 py-6 text-[10px] font-medium tracking-[0.08em] text-white/45 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {companyDetails.legalName}
          </p>

          <div className="flex gap-5">
            <a href="/privacy" className="transition hover:text-white">
              Privacy
            </a>
            <a href="/terms" className="transition hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}