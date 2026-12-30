import { Link, useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { images } from "@/lib/assets";
import { languageOf, navigation, otherLanguagePath, practice } from "@/lib/site";

const navLink =
  "border-b-2 border-transparent py-1.5 whitespace-nowrap text-[0.75rem] font-medium uppercase tracking-[0.13em] text-foreground/75 transition-colors hover:text-primary-deep";

export function SiteHeader() {
  const { pathname } = useLocation();
  const language = languageOf(pathname);
  const es = language === "es";
  const items = navigation[language];
  const switchLabel = es ? "English" : "Español";
  const bookLabel = es ? "Reservar en línea" : "Book Online";
  const portalLabel = es ? "Portal del Paciente" : "Patient Portal";
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-[92rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-5 py-2 lg:px-8">
        <Link
          to={es ? "/en-espanol" : "/"}
          className="group flex min-w-0 items-center gap-3"
          aria-label={practice.name}
        >
          <img
            src={images.logoMark}
            alt=""
            width={465}
            height={453}
            className="size-24 shrink-0 object-contain"
          />
          <span className="min-w-0 font-display text-lg leading-tight text-primary-deep transition-colors group-hover:text-link group-focus-visible:text-link motion-reduce:transition-none sm:text-xl">
            {practice.name}
          </span>
        </Link>

        <nav
          aria-label={es ? "Principal" : "Main"}
          className="order-3 col-span-2 mt-2 hidden flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-border py-3 min-[1180px]:flex"
        >
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={navLink}
              activeOptions={{ exact: item.exact }}
              activeProps={{ className: "border-gold! text-primary-deep!" }}
            >
              {item.label}
            </Link>
          ))}
          {practice.patientPortalUrl ? (
            <a
              href={practice.patientPortalUrl}
              target="_blank"
              rel="noreferrer"
              className={navLink}
            >
              {portalLabel}
            </a>
          ) : null}
          <Link to={otherLanguagePath(pathname)} lang={es ? "en" : "es"} className={navLink}>
            {switchLabel}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="gold" size="pill-sm" className="hidden sm:inline-flex">
            <a href={practice.bookingUrl} target="_blank" rel="noreferrer">
              {bookLabel}
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon-lg"
                className="rounded-full min-[1180px]:hidden"
                aria-label={es ? "Abrir menú" : "Open menu"}
              >
                <Menu aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 px-6 pt-10"
              closeLabel={es ? "Cerrar" : "Close"}
              aria-describedby={undefined}
            >
              <SheetTitle className="font-display text-xl font-normal text-primary-deep">
                {practice.name}
              </SheetTitle>
              <nav className="mt-6 flex flex-col" aria-label={es ? "Menú" : "Menu"}>
                {items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 text-sm font-medium uppercase tracking-[0.14em] text-foreground/80"
                    activeOptions={{ exact: item.exact }}
                    activeProps={{ className: "text-primary-deep!" }}
                  >
                    {item.label}
                  </Link>
                ))}
                {practice.patientPortalUrl ? (
                  <a
                    href={practice.patientPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-border py-4 text-sm font-medium uppercase tracking-[0.14em] text-foreground/80"
                  >
                    {portalLabel}
                  </a>
                ) : null}
                <Link
                  to={otherLanguagePath(pathname)}
                  onClick={() => setOpen(false)}
                  className="py-4 text-sm font-medium uppercase tracking-[0.14em] text-primary"
                >
                  {switchLabel}
                </Link>
              </nav>
              <Button asChild variant="gold" size="pill" className="mt-6 w-full">
                <a href={practice.bookingUrl} target="_blank" rel="noreferrer">
                  {bookLabel}
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
