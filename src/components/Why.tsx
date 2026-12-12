import { highlights } from "../content";
import { SectionHeading } from "./SectionHeading";

export function Why() {
  return (
    <section className="border-b border-line bg-paper" aria-labelledby="why-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading
          id="why-heading"
          eyebrow="Why IGNITE Dental Vision"
          title="Teaching built around the exam itself."
          lede="Recordings across all five competencies, a flexible 40-question test set, and personalized 1:1 feedback, taught in the small batches Dr. Tuli has mentored."
        />
        <ol className="divide-y divide-line border-y border-line">
          {highlights.map((item) => (
            <li key={item.number} className="grid grid-cols-[auto_1fr] gap-5 py-6 sm:gap-8">
              <span className="font-serif text-2xl text-brand" aria-hidden="true">
                {item.number}
              </span>
              <div>
                <h3 className="font-serif text-2xl leading-snug font-medium text-ink">{item.title}</h3>
                <p className="mt-2 max-w-xl text-pretty text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
