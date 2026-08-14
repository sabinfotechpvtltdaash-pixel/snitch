import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import Button from "./Button";

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  interest: "Cotton Sarees",
  message: "",
};

export default function EnquiryForm({ dark = false }) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Frontend-only demo. Connect this later to Formspree, EmailJS, or your API.
    setSubmitted(true);
    setForm(initialForm);
  }

  const labelClass = `mb-2 block text-[11px] font-bold tracking-[0.16em] uppercase ${
    dark ? "text-white/70" : "text-muted"
  }`;

  const inputClass = `w-full border-b bg-transparent py-3 text-base outline-none transition-colors placeholder:text-current/35 focus:border-gold ${
    dark
      ? "border-white/25 text-white"
      : "border-ink/20 text-ink"
  }`;

  if (submitted) {
    return (
      <div
        className={`flex min-h-96 flex-col items-center justify-center rounded-2xl border px-7 text-center ${
          dark
            ? "border-white/15 bg-white/5 text-white"
            : "border-ink/10 bg-sand/35 text-ink"
        }`}
      >
        <CheckCircle2 className="mb-5 text-gold" size={48} strokeWidth={1.5} />
        <p className="font-display text-3xl">Thank you for reaching out.</p>
        <p className={`mt-3 max-w-sm leading-7 ${dark ? "text-white/70" : "text-muted"}`}>
          Your enquiry has been noted. Our team will connect with you shortly.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 text-xs font-bold tracking-[0.15em] text-gold uppercase"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={labelClass}>
          Full name *
        </label>
        <input
          required
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Company / Store
        </label>
        <input
          id="company"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Business name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email address *
        </label>
        <input
          required
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="name@company.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone number *
        </label>
        <input
          required
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+91 00000 00000"
          className={inputClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="interest" className={labelClass}>
          I am interested in
        </label>
        <select
          id="interest"
          name="interest"
          value={form.interest}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="Cotton Sarees">Cotton Sarees</option>
          <option value="Dress Materials">Dress Materials</option>
          <option value="Ethnic Fabrics">Ethnic Fabrics</option>
          <option value="Wholesale Partnership">Wholesale Partnership</option>
          <option value="Catalogue Request">Catalogue Request</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className={labelClass}>
          Your requirement
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows="4"
          placeholder="Tell us about the products, quantity, or catalogue you need."
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="pt-2 sm:col-span-2">
        <Button type="submit" variant={dark ? "light" : "primary"}>
          Send Enquiry <Send size={15} />
        </Button>
      </div>
    </form>
  );
}