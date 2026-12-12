import { site } from "../content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer>
      <div id="disclaimer" className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="max-w-4xl border-l-4 border-brand pl-5 sm:pl-6">
            <h2 className="text-sm font-semibold tracking-[0.16em] text-brand uppercase">
              Disclaimer
            </h2>
            <p className="mt-3 text-base leading-relaxed text-pretty text-ink sm:text-lg">
              {site.disclaimer}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-navy text-white" data-theme="inverse">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <a href="#top" className="inline-block rounded-sm">
              <Logo variant="on-dark" className="h-16 w-auto" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Independent NDECC SJT preparation for internationally trained dentists.
            </p>
          </div>
          <ul className="flex flex-col gap-2 text-sm font-semibold">
            <li>
              <a className="break-anywhere hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a
                className="hover:underline"
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Community
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#top">
                Back to top
              </a>
            </li>
          </ul>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-white/70 sm:px-8">
            © {new Date().getFullYear()} IGNITE Dental Vision. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
