import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/lib/assets";
import { conditions, type Language } from "@/lib/site";

import { PageHero } from "./PageHero";
import { TealFade } from "./TealFade";

const copy = {
  en: {
    title: "About Us",
    intro:
      "Oasis Behavioral Health offers psychiatric and counseling services for children, adolescent, and adult patients. We are committed to support families in Union County and the surrounding areas through prevention, intervention, treatment, and education.",
    conditions: "Conditions We Treat",
    providers: "Our Providers",
    patientAlt: "A patient talking with her provider",
    journalAlt: "A couple speaking with a counselor",
    childAlt: "A child smiling with a counselor",
    plaqueAlt:
      "BusinessRate Top 3 2026 award plaque: Oasis Behavioral Health, Mental Health Clinic, Union County, North Carolina",
  },
  es: {
    title: "Sobre Nosotros",
    intro:
      "Oasis Behavioral Health ofrece servicios de psiquiatria y consejeria para los niños, los adolescentes y los adultos. Estamos comprometidos en apoyar a las familias en el Condado de Union y las áreas aledañas a través de la prevención el tratamiento y a la educación.",
    conditions: "Condiciones Que Tratamos",
    providers: "Nuestros Proveedores de Salud",
    patientAlt: "Una paciente hablando con su proveedora",
    journalAlt: "Una pareja hablando con un consejero",
    childAlt: "Una niña sonriendo con una consejera",
    plaqueAlt: "",
  },
} as const;

export function AboutPage({ language }: { language: Language }) {
  const t = copy[language];
  const providersTo = language === "es" ? "/nuestros-proveedores-de-salud" : "/our-providers";

  return (
    <div lang={language}>
      <PageHero
        eyebrow="Oasis Behavioral Health"
        title={t.title}
        image={images.child}
        imageAlt={t.childAlt}
      >
        <p>{t.intro}</p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-5 gap-4">
            <img
              src={images.journal}
              alt={t.journalAlt}
              width={1067}
              height={1600}
              fetchPriority="high"
              className="col-span-3 aspect-[3/4] w-full rounded-3xl object-cover"
            />
            <div className="col-span-2 flex flex-col gap-4 pt-10">
              <img
                src={images.patient}
                alt={t.patientAlt}
                width={1600}
                height={1067}
                loading="lazy"
                className="aspect-square w-full rounded-3xl object-cover"
              />
              <img
                src={images.child}
                alt={t.childAlt}
                width={1600}
                height={1067}
                loading="lazy"
                className="aspect-square w-full rounded-3xl object-cover"
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl text-primary sm:text-4xl">{t.conditions}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {conditions[language].map((condition) => (
                <li
                  key={condition}
                  className="flex items-center gap-3 rounded-2xl bg-secondary px-5 py-4 font-medium text-secondary-foreground"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal-fill text-primary-foreground">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {condition}
                </li>
              ))}
            </ul>
            <Button asChild size="pill" className="mt-10">
              <Link to={providersTo}>
                {t.providers}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {language === "en" ? (
        <>
          <TealFade edge="above" />
          <section className="surface-teal">
            <div className="mx-auto flex max-w-7xl justify-center px-5 py-16 lg:px-8">
              <img
                src={images.plaque}
                alt={t.plaqueAlt}
                width={719}
                height={900}
                loading="lazy"
                className="w-64 rounded-xl shadow-soft sm:w-72"
              />
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
