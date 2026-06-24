import Marquee from "@/components/Marquee";

const PUBLICATIONS = [
  "Architectural Digest India",
  "domus",
  "Dezeen",
  "ArchDaily",
  "Hindustan Times",
  "RIBA Journal",
  "Surface Asia",
  "Outlook India",
];

export default function Press() {
  return (
    <section className="border-y border-rule bg-void py-16" aria-label="Press and recognition">
      <Marquee
        items={PUBLICATIONS.map((p) => `${p} ·`)}
        duration={42}
        itemClassName="font-display text-xl font-light italic text-stone-dim"
      />
      <p className="mt-8 text-center font-body text-sm font-light text-stone-dim">
        Featured in the publications that matter.
      </p>
    </section>
  );
}
