import SectionLabel from "@/components/SectionLabel";
import VaastuMandala from "@/components/VaastuMandala";

const PILLARS = [
  {
    sanskrit: "Sthaan",
    meaning: "Place",
    body: "We begin every project by reading the land. Its slope, its shadow, its memory of water, its relationship with the road. The site is not a canvas. It is a partner.",
  },
  {
    sanskrit: "Vayu",
    meaning: "Air",
    body: "Ventilation is not an engineering solution. It is a cultural act. In every home we design, air moves the way the inhabitant needs it to — not the way a duct allows it to.",
  },
  {
    sanskrit: "Kaala",
    meaning: "Time",
    body: "Buildings age. We design for how they age. Materials are chosen for the patina they develop at year 5, year 20, year 50. Beauty should deepen, not fade.",
  },
  {
    sanskrit: "Purush",
    meaning: "Human",
    body: "The body is the measure of all space. Not the modular man. Not the BIM object. The actual body of the person who will live here, work here, pray here.",
  },
];

export default function Philosophy() {
  return (
    <section className="relative bg-void lg:grid lg:grid-cols-2" aria-labelledby="philosophy-heading">
      {/* Left — sticky manifesto */}
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between">
        <div className="px-6 pt-26 lg:px-12">
          <SectionLabel>Our Philosophy</SectionLabel>
          <blockquote
            id="philosophy-heading"
            className="font-display text-5xl font-light italic leading-[1.15] text-stone max-lg:text-3xl"
          >
            &ldquo;Architecture is not
            <br />
            the art of enclosure.
            <br />
            It is the art of
            <br />
            inhabiting time.&rdquo;
          </blockquote>
          <p className="mt-8 font-body text-sm font-light text-stone-dim">
            — Sanket Kalange, Principal Architect
          </p>
        </div>
        <div className="hidden px-12 pb-12 lg:block" aria-hidden="true">
          <VaastuMandala className="h-60 w-60 opacity-[0.08]" strokeOpacity={0.8} rotate={false} />
        </div>
      </div>

      {/* Right — four pillars, each a full viewport */}
      <div>
        {PILLARS.map((pillar, i) => (
          <article
            key={pillar.sanskrit}
            className="flex min-h-screen items-center px-6 py-22 lg:px-16"
          >
            <div className="max-w-lg">
              <p className="font-mono text-2xs tracking-[0.28em] text-mist">
                {String(i + 1).padStart(2, "0")} — {pillar.meaning.toUpperCase()}
              </p>
              <span className="my-6 block h-px w-16 bg-limestone" aria-hidden="true" />
              <h3 className="font-display text-4xl font-light italic text-stone max-lg:text-2xl">
                {pillar.sanskrit}
              </h3>
              <p className="mt-6 font-body text-base font-light leading-relaxed text-stone-dim">
                {pillar.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
