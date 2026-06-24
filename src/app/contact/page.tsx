import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Sanket Kalange & Associates. Studio 4B, Baner Road, Pune. Initial consultations are complimentary; we respond within 24 hours.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-[1800px] gap-20 px-6 pb-30 pt-36 lg:grid-cols-2 lg:px-12">
      {/* Left — sticky studio details */}
      <div className="lg:sticky lg:top-36 lg:h-fit">
        <SectionLabel>Contact</SectionLabel>
        <h1 className="font-display text-5xl font-light italic text-stone max-lg:text-3xl">
          Let&rsquo;s begin.
        </h1>
        <p className="mt-8 max-w-md font-body text-base font-light leading-loose text-stone-dim">
          We respond within 24 hours.
          <br />
          Initial consultations are complimentary.
        </p>
        <div className="mt-12 space-y-8 font-mono text-xs leading-loose tracking-[0.12em] text-limestone">
          <p>
            <a href="mailto:studio@sanketkalange.in" className="transition-colors duration-300 hover:text-brass">
              studio@sanketkalange.in
            </a>
            <br />
            <a href="tel:+912041208800" className="transition-colors duration-300 hover:text-brass">
              +91 20 4120 8800
            </a>
          </p>
          <address className="not-italic">
            STUDIO 4B, BANER ROAD
            <br />
            PUNE — 411 045
            <br />
            MAHARASHTRA, INDIA
          </address>
        </div>
      </div>

      {/* Right — the form */}
      <div className="lg:pt-20">
        <ContactForm />
      </div>
    </div>
  );
}
