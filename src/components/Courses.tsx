import { courses, enquiryMailto, freeOffering, site, weeklyRhythm } from "../content";
import { ButtonLink } from "./ButtonLink";
import { SectionHeading } from "./SectionHeading";

export function Courses() {
  return (
    <section id="courses" aria-labelledby="courses-heading" className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="courses-heading"
          eyebrow="Courses"
          title="Choose a course, or start with the free community."
          lede="Fees are in Canadian dollars. The NDECC SJT Course is CAD 1,175 plus 13% HST. The Edge Batch is CAD 1,175 plus applicable HST."
        />

        <div className="mt-12 flex flex-col gap-6">
          {courses.map((course) => (
            <article
              key={course.id}
              className="grid gap-8 rounded-3xl border border-line bg-white p-7 shadow-[0_1px_0_rgba(20,36,51,0.04)] sm:p-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12"
            >
              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-brand uppercase">
                  {course.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl">
                  {course.title}
                </h3>
                <p className="mt-4 max-w-2xl text-pretty text-muted">{course.summary}</p>
                <ul className="mt-6 space-y-3">
                  {course.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-ink">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {course.showSchedule ? (
                  <div className="mt-8">
                    <h4 className="text-sm font-semibold tracking-[0.14em] text-ink uppercase">
                      Weekly rhythm
                    </h4>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                      {weeklyRhythm.map((slot) => (
                        <li key={slot.when} className="rounded-2xl bg-paper px-4 py-3">
                          <p className="text-sm font-semibold text-ink">{slot.when}</p>
                          <p className="text-sm text-muted">{slot.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col justify-between gap-6 rounded-2xl bg-paper p-6 lg:bg-transparent lg:p-0 lg:pl-10 lg:border-l lg:border-line">
                <div>
                  <p className="text-sm font-semibold tracking-[0.14em] text-muted uppercase">Fee</p>
                  <p className="mt-2 font-serif text-4xl text-ink">{course.fee}</p>
                  <p className="mt-1 text-muted">{course.tax}</p>
                  {course.total ? <p className="mt-2 font-semibold text-ink">{course.total}</p> : null}
                </div>
                <ButtonLink href={enquiryMailto(course.title)} className="w-full">
                  Enquire about this course
                </ButtonLink>
              </div>
            </article>
          ))}

          <article
            className="rounded-3xl bg-brand p-7 text-white sm:p-10"
            data-theme="inverse"
          >
            <p className="text-sm font-semibold tracking-[0.16em] text-white/80 uppercase">
              {freeOffering.eyebrow}
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight font-medium sm:text-4xl">
              {freeOffering.title}
            </h3>
            <p className="mt-4 max-w-2xl text-pretty text-white/90">{freeOffering.summary}</p>
            <ul className="mt-6 space-y-3">
              {freeOffering.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href={site.whatsapp} variant="inverse" external>
                Join the community
              </ButtonLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
