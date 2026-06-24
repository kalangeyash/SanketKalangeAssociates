import Link from "next/link";
import Magnetic from "@/components/Magnetic";

export default function CtaBanner() {
  return (
    <section className="bg-limestone py-36 text-void" aria-labelledby="cta-heading">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <h2
          id="cta-heading"
          className="font-display text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-[0.95]"
        >
          Start with a conversation.
        </h2>
        <p className="mt-6 max-w-md font-body text-lg font-normal text-void/70">
          Every great building begins with someone deciding to ask a question.
        </p>
        <Magnetic className="mt-14">
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 bg-void px-12 py-5 font-body text-sm uppercase tracking-[0.18em] text-stone transition-colors duration-300 hover:bg-brass-dark hover:text-stone"
          >
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
