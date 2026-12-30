import { Link, useLocation } from "@tanstack/react-router";
import { Clock3 } from "lucide-react";
import type { ReactNode } from "react";

import { images } from "@/lib/assets";
import { footerNavigation, languageOf, officeHours, practice } from "@/lib/site";

import { TealFade } from "./TealFade";

export function SiteFooter() {
  const { pathname } = useLocation();
  const es = languageOf(pathname) === "es";
  const hours = officeHours[es ? "es" : "en"];

  return (
    <>
      <TealFade edge="above" />
      <footer className="surface-teal">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
          <div>
            <img
              src={images.logoFull}
              alt={practice.name}
              width={540}
              height={667}
              loading="lazy"
              className="w-44 rounded-lg bg-card p-3"
            />
            <address className="mt-6 space-y-1 not-italic text-on-teal-soft">
              <p>{practice.street}</p>
              <p>{practice.cityLine}</p>
              <p className="pt-3">
                {es ? "Teléfono" : "Phone"}:{" "}
                <a href={practice.phoneHref} className="underline-offset-4 hover:underline">
                  {practice.phone}
                </a>
              </p>
              <p>Fax: {practice.fax}</p>
              <p>
                <a href="#portfolio-demo" className="underline-offset-4 hover:underline">
                  {practice.email}
                </a>
              </p>
            </address>
            <div className="mt-6 border-t border-primary-foreground/15 pt-5 text-sm">
              <div className="flex items-center gap-2">
                <Clock3 className="size-4 shrink-0 text-gold" aria-hidden />
                <p className="font-medium text-primary-foreground">{hours.title}</p>
              </div>
              <div className="mt-2 space-y-1 text-on-teal-soft">
                <p>
                  {hours.compactWeekdays}: {hours.weekdayHours}
                </p>
                <p>
                  {hours.compactWeekend}: {hours.closed}
                </p>
              </div>
            </div>
          </div>

          <FooterColumn title="English">
            {footerNavigation.en.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Español">
            {footerNavigation.es.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title={es ? "Información" : "Information"}>
            <li>
              <Link to="/privacy-policy" className="underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-conditions" className="underline-offset-4 hover:underline">
                Terms &amp; Conditions
              </Link>
            </li>
            {practice.patientPortalUrl ? (
              <li>
                <a
                  href={practice.patientPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  {es ? "Portal del Paciente" : "Patient Portal"}
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={practice.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
              >
                {es ? "Cómo llegar" : "Directions"}
              </a>
            </li>
          </FooterColumn>
        </div>
        <div className="border-t border-primary-foreground/15">
          <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-on-teal-soft lg:px-8">
            © {practice.name}
          </p>
        </div>
      </footer>
    </>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-on-teal-gold">{title}</p>
      <ul className="mt-5 space-y-3 text-on-teal-soft">{children}</ul>
    </div>
  );
}
