import type { Metadata } from "next";
import { site } from "@/config/site";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  const items = [
    { label: "WhatsApp / Phone", value: site.phoneDisplay, href: `https://wa.me/${site.whatsapp}` },
    { label: "Email", value: "abirabdullah.dev@gmail.com", href: `mailto:${site.email}` },
    { label: "GitHub", value: "abirabdullahs", href: site.github },
    { label: "LinkedIn", value: "abirabdullah", href: site.linkedin },
  ];
  return (
    <section className="wrap section page-head">
      <p className="eyebrow">Contact</p>
      <h1>Let&apos;s <em>talk</em></h1>
      <div className="split">
        <ul className="list contact-list">
          {items.map((i) => (
            <li key={i.label}>
              <a href={i.href} target="_blank" rel="noreferrer">
                <span className="muted small">{i.label}</span>
                <strong>{i.value}</strong>
                <span className="arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </div>
    </section>
  );
}
