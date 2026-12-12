import { enrolSteps, enquiryMailto, site } from "../content";
import { ButtonLink } from "./ButtonLink";
import { SectionHeading } from "./SectionHeading";

export function Enrol() {
  return (
    <section id="enrol" aria-labelledby="enrol-heading" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="enrol-heading"
          eyebrow="Enrolment"
          title="How to enrol"
          lede="Three steps. No application form on this page — write directly, or join the community."
        />

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {enrolSteps.map((step) => (
            <li key={step.number} className="rounded-3xl border border-line bg-white p-6">
              <p className="font-serif text-3xl text-brand" aria-hidden="true">
                {step.number}
              </p>
              <h3 className="mt-4 font-serif text-2xl leading-snug font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-pretty text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <div
          className="mt-10 rounded-3xl bg-navy px-6 py-8 text-white sm:px-10 sm:py-10"
          data-theme="inverse"
        >
          <h3 className="font-serif text-3xl font-medium">Contact IGNITE Dental Vision</h3>
          <p className="mt-3 max-w-2xl text-pretty text-white/85">
            Email {site.email}, or join the WhatsApp Community, “{site.communityName}”, for
            practice updates and the free monthly 45-minute SJT practice session on Zoom.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={enquiryMailto("IGNITE Dental Vision")} variant="inverse">
              Email {site.email}
            </ButtonLink>
            <ButtonLink href={site.whatsapp} variant="inverse-ghost" external>
              Join the WhatsApp Community
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
