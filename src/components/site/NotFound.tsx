import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/lib/assets";
import { practice } from "@/lib/site";

import { Eyebrow } from "./Eyebrow";

/** Shown inside the site header and footer for any address that has no page. */
export function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center lg:px-8 lg:py-28">
      <img
        src={images.logoMark}
        alt=""
        width={96}
        height={96}
        className="size-24 rounded-2xl bg-card object-contain p-2 shadow-soft"
      />
      <div className="mt-8">
        <Eyebrow>{practice.name}</Eyebrow>
      </div>
      <h1 className="mt-4 text-4xl text-primary-deep sm:text-5xl">
        Page <span className="accent-word">not found</span>
      </h1>
      <p className="mt-5 max-w-xl text-lg font-light text-muted-foreground">
        We couldn’t find the page you were looking for. It may have moved, or the address may have
        been typed incorrectly.
      </p>
      <div lang="es" className="mt-8 border-t border-border pt-8">
        <h2 className="text-2xl text-primary-deep sm:text-3xl">Página no encontrada</h2>
        <p className="mt-3 max-w-xl text-lg font-light text-muted-foreground">
          No pudimos encontrar la página que buscaba. Es posible que se haya movido o que la
          dirección se haya escrito incorrectamente.
        </p>
      </div>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="gold" size="pill">
          <Link to="/">Return to Home</Link>
        </Button>
        <Button asChild variant="outline" size="pill">
          <Link to="/contact-us">Contact Us</Link>
        </Button>
      </div>
      <div lang="es" className="mt-3 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="gold" size="pill">
          <Link to="/en-espanol">Volver al inicio</Link>
        </Button>
        <Button asChild variant="outline" size="pill">
          <Link to="/contactenos">Contáctenos</Link>
        </Button>
      </div>
      <a
        href={practice.phoneHref}
        className="mt-8 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
      >
        <Phone className="size-4" aria-hidden />
        {practice.phone}
      </a>
    </section>
  );
}
