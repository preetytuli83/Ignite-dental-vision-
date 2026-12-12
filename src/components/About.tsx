import { credentials } from "../content";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div
              className="flex h-28 w-28 items-center justify-center rounded-full bg-brand text-white shadow-[0_18px_40px_-24px_rgba(35,114,175,0.9)]"
              aria-hidden="true"
            >
              <span className="font-serif text-4xl font-medium tracking-wide">PT</span>
            </div>
            <p className="mt-6 font-serif text-3xl leading-tight text-ink">Dr. Preety Tuli</p>
            <p className="mt-2 text-muted">BDS, MDS (Oral Surgery)</p>
            <p className="text-muted">Practising dentist, Ontario</p>
          </div>

          <div>
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="Meet Dr. Tuli"
              lede="Dr. Preety Tuli is an RCDSO-registered practising dentist in Ontario, and the instructor for IGNITE Dental Vision."
            />
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-pretty text-muted">
              <p>
                She holds a BDS and an MDS in Oral Surgery, and she became NDEB Certified in
                2023. She is registered with the Royal College of Dental Surgeons of Ontario.
              </p>
              <p>
                In Canada, Dr. Tuli practises as a Clinical Dentist with the City of Hamilton
                Public Health and as an Associate Dentist in private practice. Her clinical
                experience spans 14+ years, across international and Canadian dentistry.
              </p>
              <p>
                She has mentored 12+ successful SJT batches, with teaching across all five
                competencies, a flexible mock schedule, and personalized 1:1 feedback.
              </p>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {credentials.map((item) => (
                <li key={item.label} className="rounded-2xl border border-line bg-white px-4 py-4">
                  <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1.5 leading-snug text-ink">{item.value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
