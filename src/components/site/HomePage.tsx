import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/lib/assets";
import { conditions, practice, providers, type Language } from "@/lib/site";

import { ContactSection } from "./ContactSection";
import { AccentTitle, Eyebrow, SectionHeading } from "./Eyebrow";
import { HeaderFade } from "./TealFade";

const copy = {
  en: {
    eyebrow: "Psychiatry & Counseling · Monroe, NC",
    headline: "Let us provide you with the",
    headlineAccent: "personalized care you deserve.",
    intro:
      "Oasis Behavioral Health is a psychiatric practice that has experienced providers who have been helping the community since 2014. We believe in keeping our community healthy. We’re committed to exceeding our patients’ expectations by providing compassionate, personalized, and evidence-based care.",
    points: [
      "Psychiatric and counseling services",
      "Children, adolescent, and adult patients",
      "Union County and the surrounding areas",
      "Care in English and Spanish",
    ],
    book: "Book Online",
    call: "Call",
    heroAlt: "A family smiling during a visit with their provider",
    panelTitle: "Helping the community",
    panelAccent: "since 2014.",
    panelText:
      "Oasis Behavioral Health is dedicated to the wellness of individuals, their families in Union County and the surrounding communities through prevention, intervention, treatment, and education.",
    stats: [
      ["2014", "Helping the community since"],
      [String(providers.length), "Providers"],
      ["Top 3", "BusinessRate 2026 award"],
      ["EN · ES", "English and Spanish"],
    ],
    conditionsEyebrow: "About Us",
    conditionsTitle: "Conditions We Treat",
    conditionsAlt: "A couple speaking with a counselor",
    conditionsLink: "About Us",
    teamEyebrow: "Our Providers",
    teamTitle: "Our Providers",
    teamText:
      "Our providers offer various psychiatric and counseling services all while ensuring compassion, acceptance, respect, empowerment, and sincerity in every step of their treatment plans.",
    teamAlt: "An attentive therapist listening to a patient",
    teamLink: "Our Providers",
    contactEyebrow: "Contact Us",
  },
  es: {
    eyebrow: "Psiquiatría y Consejería · Monroe, NC",
    headline: "Déjenos proveer el",
    headlineAccent: "servicio personalizado que usted merece.",
    intro:
      "Oasis Behavioral Health es una clínica psiquiátrica que tiene proveedores de salud mental que han estado ayudando a la comunidad desde el 2014. Creemos en mantener a nuestra comunidad saludable. Nos comprometemos a superar las expectativas de nuestros pacientes ofreciendo una atención compasiva, personalizada y basada en la evidencia.",
    points: [
      "Servicios de psiquiatría y consejería",
      "Niños, adolescentes y adultos",
      "Condado de Union y las áreas aledañas",
      "Atención en inglés y en español",
    ],
    book: "Reservar en línea",
    call: "Llamar",
    heroAlt: "Una familia sonriendo durante una visita con su proveedor",
    panelTitle: "Ayudando a la comunidad",
    panelAccent: "desde el 2014.",
    panelText:
      "Oasis Behavioral Health está comprometida con el bienestar de los individuos, sus familias en el Condado de Union y las comunidades aledañas a través de la prevención, la intervención y la educación.",
    stats: [
      ["2014", "Ayudando a la comunidad desde"],
      [String(providers.length), "Proveedores"],
      ["Top 3", "Premio BusinessRate 2026"],
      ["EN · ES", "Inglés y español"],
    ],
    conditionsEyebrow: "Sobre Nosotros",
    conditionsTitle: "Condiciones Que Tratamos",
    conditionsAlt: "Una pareja hablando con un consejero",
    conditionsLink: "Sobre Nosotros",
    teamEyebrow: "Nuestros Proveedores",
    teamTitle: "Nuestros Proveedores",
    teamText:
      "Nuestros proveedores de salud ofrecen varios servicios psiquiátricos y de consejería mientras se aseguran de mostrar compasión, aceptación, respeto y honestidad en cada paso de sus planes de tratamiento.",
    teamAlt: "Una terapeuta escuchando con atención a un paciente",
    teamLink: "Nuestros Proveedores de Salud",
    contactEyebrow: "Contáctenos",
  },
} as const;

export function HomePage({ language }: { language: Language }) {
  const t = copy[language];
  const es = language === "es";
  const aboutTo = es ? "/sobre-nosotros" : "/about-us";
  const providersTo = es ? "/nuestros-proveedores-de-salud" : "/our-providers";

  return (
    <div lang={language}>
      {/* Split opening: dark panel with the headline, cream panel with the practice at a glance. */}
      <section className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="surface-teal relative flex items-center overflow-hidden">
          <HeaderFade />
          <div
            aria-hidden
            className="absolute -bottom-48 -right-32 size-[28rem] rounded-full bg-teal-glow blur-3xl"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 hidden h-(--fade-size) fade-into-card lg:block"
          />
          <div className="relative w-full px-5 py-16 sm:px-10 lg:py-24 lg:pl-[max(2rem,calc((100vw-92rem)/2+2rem))] lg:pr-14">
            <Eyebrow tone="light">{t.eyebrow}</Eyebrow>
            <h1 className="mt-6 max-w-2xl text-5xl leading-[1.08] sm:text-6xl xl:text-7xl">
              {t.headline} <span className="accent-word-light">{t.headlineAccent}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg font-light text-on-teal-soft">{t.intro}</p>
            <ul className="mt-8 space-y-3">
              {t.points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <Check className="size-4 shrink-0 text-gold" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild variant="inverse" size="pill">
                <a href={practice.bookingUrl} target="_blank" rel="noreferrer">
                  {t.book}
                  <ArrowRight aria-hidden />
                </a>
              </Button>
              <a
                href={practice.phoneHref}
                className="inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
              >
                <Phone className="size-4 text-gold" aria-hidden />
                {t.call} {practice.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col bg-cream">
          <img
            src={images.family}
            alt={t.heroAlt}
            width={1600}
            height={1068}
            fetchPriority="high"
            className="h-56 w-full object-cover object-[center_30%] sm:h-72"
          />
          <div className="relative flex-1 px-5 pb-14 pt-16 sm:px-10 lg:pr-[max(2rem,calc((100vw-92rem)/2+2rem))]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(var(--fade-size),3.5rem)] fade-into-card"
            />
            <span className="absolute -top-12 left-5 grid size-24 place-items-center rounded-full bg-card shadow-soft sm:left-10">
              <img src={images.logoMark} alt="" width={72} height={72} className="size-18" />
            </span>
            <h2 className="text-3xl text-primary-deep sm:text-4xl">
              {t.panelTitle} <span className="accent-word">{t.panelAccent}</span>
            </h2>
            <p className="mt-5 max-w-xl font-light text-foreground/85">{t.panelText}</p>
            <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-gold/40 bg-card">
              {t.stats.map(([value, label], index) => (
                <div
                  key={label}
                  className={`flex flex-col-reverse gap-1 p-6 ${index % 2 === 0 ? "border-r border-gold/40" : ""} ${index < 2 ? "border-b border-gold/40" : ""}`}
                >
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="font-display text-4xl text-primary-deep">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="border-b border-border bg-card">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-12 gap-y-3 px-5 py-6 text-sm uppercase tracking-[0.12em] text-foreground/75 lg:px-8">
          <li>
            <a
              href={practice.phoneHref}
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <Phone className="size-4 text-primary" aria-hidden />
              {practice.phone}
            </a>
          </li>
          <li className="inline-flex items-center gap-2">
            <MapPin className="size-4 text-primary" aria-hidden />
            {practice.street}, {practice.cityLine}
          </li>
          <li>
            <a
              href="#portfolio-demo"
              className="inline-flex items-center gap-2 normal-case tracking-normal hover:text-primary"
            >
              <Mail className="size-4 text-primary" aria-hidden />
              {practice.email}
            </a>
          </li>
        </ul>
      </section>

      {/* Conditions */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <img
              src={images.logoMark}
              alt=""
              width={465}
              height={453}
              loading="lazy"
              className="mb-6 size-20 object-contain"
            />
            <SectionHeading eyebrow={t.conditionsEyebrow} title={t.conditionsTitle} />
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {conditions[language].map((condition) => (
                <li
                  key={condition}
                  className="flex items-center gap-3 border-b border-border py-4 text-lg"
                >
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-gold" />
                  {condition}
                </li>
              ))}
            </ul>
            <Link
              to={aboutTo}
              className="mt-10 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              {t.conditionsLink}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <img
            src={images.journal}
            alt={t.conditionsAlt}
            width={1067}
            height={1600}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      {/* Providers */}
      <section className="cream-flow">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
          <img
            src={images.therapist}
            alt={t.teamAlt}
            width={1600}
            height={1067}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <div>
            <Eyebrow>{t.teamEyebrow}</Eyebrow>
            <h2 className="mt-4 text-4xl text-primary-deep sm:text-5xl">
              <AccentTitle title={t.teamTitle} />
            </h2>
            <p className="mt-6 text-lg font-light text-foreground/85">{t.teamText}</p>
            <Button asChild size="pill" className="mt-9">
              <Link to={providersTo}>
                {t.teamLink}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <ContactSection language={language} eyebrow={t.contactEyebrow} />
    </div>
  );
}
