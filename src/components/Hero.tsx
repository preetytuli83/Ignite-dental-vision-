import { enquiryMailto, site } from "../content";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";

const points = [
  { figure: "5", label: "SJT competencies" },
  { figure: "40", label: "Questions in the test set" },
  { figure: "12+", label: "Batches mentored" },
] as const;

export function Hero() {
  return (
    <section className="border-b border-line bg-[radial-gradient(ellipse_at_top_left,rgba(35,114,175,0.08),transparent_55%)]">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(280px,0.88fr)] lg:gap-16 lg:py-20">
        <div className="order-2 lg:order-1">
          <p className="text-sm font-semibold tracking-[0.16em] text-brand uppercase">
            NDECC Situational Judgement
          </p>
          <h1 className="mt-4 max-w-xl font-serif text-[2.6rem] leading-[1.08] font-medium tracking-tight text-balance text-ink sm:text-6xl">
            Prepare for Canada’s NDECC SJT with feedback on every mock.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            IGNITE Dental Vision helps internationally trained dentists prepare for the
            Situational Judgement exam — all five competencies, small exclusive batches, and
            personalized 1:1 feedback on every mock.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={site.whatsapp} external className="w-full sm:w-auto">
              Join the free WhatsApp Community
            </ButtonLink>
            <ButtonLink
              href={enquiryMailto("IGNITE Dental Vision")}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              Enquire by email
            </ButtonLink>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {points.map((point) => (
              <div key={point.label}>
                <dt className="font-serif text-3xl leading-none text-ink">{point.figure}</dt>
                <dd className="mt-2 text-sm leading-snug text-muted">{point.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 mx-auto w-full max-w-44 sm:max-w-52 lg:order-2 lg:max-w-none">
          <Logo
            variant="full"
            decorative
            priority
            className="aspect-square w-full rounded-[2rem] object-cover shadow-[0_30px_70px_-36px_rgba(16,36,51,0.7)]"
          />
        </div>
      </div>
    </section>
  );
}
