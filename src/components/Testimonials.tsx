import { testimonial, trainingRecord } from "../content";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  const quote = testimonial.quote?.trim() ?? "";
  const hasQuote = quote.length > 0;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-line bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title={hasQuote ? "In their own words" : "A record of careful preparation"}
          lede={
            hasQuote
              ? undefined
              : "Candidate reflections are published here only as exact, verified quotations."
          }
        />

        {hasQuote ? (
          <figure className="mt-12 max-w-3xl border-l-2 border-brand pl-6 sm:pl-8">
            <blockquote className="font-serif text-3xl leading-snug text-pretty text-ink sm:text-4xl">
              {quote}
            </blockquote>
            {testimonial.credit ? (
              <figcaption className="mt-6 text-sm font-semibold tracking-[0.14em] text-brand uppercase">
                {testimonial.credit}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        <dl className="mt-12 grid gap-4 md:grid-cols-3">
          {trainingRecord.map((item) => (
            <div key={item.figure} className="rounded-3xl bg-paper px-6 py-7">
              <dt className="font-serif text-5xl text-brand">{item.figure}</dt>
              <dd className="mt-3 text-pretty text-ink">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
