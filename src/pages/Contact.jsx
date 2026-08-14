import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Container from "../components/layout/Container";
import SectionHeading from "../components/layout/SectionHeading";
import EnquiryForm from "../components/shared/EnquiryForm";
import ScrollReveal from "../components/shared/ScrollReveal";
import { companyDetails } from "../data/navigation";

export default function Contact() {
  const contactItems = [
    {
      icon: Mail,
      label: "Email us",
      value: companyDetails.email,
      href: `mailto:${companyDetails.email}`,
    },
    {
      icon: Phone,
      label: "Call us",
      value: companyDetails.phone,
      href: `tel:${companyDetails.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Start a WhatsApp conversation",
      href: `https://wa.me/${companyDetails.whatsapp}`,
    },
    {
      icon: MapPin,
      label: "Based in",
      value: companyDetails.location,
      href: "https://www.google.com/maps/search/Mumbai,+India",
    },
  ];

  return (
    <main className="bg-cream pt-32">
      <section className="pb-24 pt-16 sm:pb-28 lg:pb-36">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Contact Us"
                title="Let’s begin with a conversation."
                description="For product information, catalogue requests, retailer interest, or wholesale enquiries, contact Snitch Textiles."
              />

              <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <ScrollReveal key={item.label} delay={index * 0.08}>
                      <a
                        href={item.href}
                        target={item.label === "WhatsApp" ? "_blank" : undefined}
                        rel={item.label === "WhatsApp" ? "noreferrer" : undefined}
                        className="group flex items-center gap-4 py-5"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand text-clay transition group-hover:bg-clay group-hover:text-white">
                          <Icon size={18} strokeWidth={1.8} />
                        </span>

                        <span>
                          <span className="block text-[10px] font-bold tracking-[0.16em] text-muted uppercase">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-sm text-ink transition group-hover:text-clay">
                            {item.value}
                          </span>
                        </span>
                      </a>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            <ScrollReveal direction="left">
              <div className="rounded-2xl bg-sand/55 p-6 sm:p-9 lg:p-10">
                <p className="text-[10px] font-bold tracking-[0.2em] text-clay uppercase">
                  Send an enquiry
                </p>

                <h2 className="mt-4 font-display text-4xl leading-tight text-ink">
                  How can we help?
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-6 text-muted">
                  Share your product requirement and preferred contact details.
                  We will use this information to respond to your enquiry.
                </p>

                <EnquiryForm />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </main>
  );
}