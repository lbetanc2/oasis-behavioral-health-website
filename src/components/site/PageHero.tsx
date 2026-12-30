import type { ReactNode } from "react";

import { images } from "@/lib/assets";

import { AccentTitle, Eyebrow } from "./Eyebrow";
import { HeaderFade, TealFade } from "./TealFade";

/** The dark title band at the top of every inner page, with an optional photo on the right. */
export function PageHero({
  eyebrow,
  title,
  accent,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <>
      <section className="surface-teal relative overflow-hidden">
        <HeaderFade />
        <div
          aria-hidden
          className="absolute -bottom-40 -right-24 size-96 rounded-full bg-teal-glow blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-stretch gap-x-14 px-5 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div className="py-14 lg:py-20">
            <img
              src={images.logoMark}
              alt=""
              width={465}
              height={453}
              className="mb-7 size-20 rounded-2xl bg-card object-contain p-2 shadow-soft"
            />
            {eyebrow ? <Eyebrow tone="light">{eyebrow}</Eyebrow> : null}
            <h1 className="mt-5 text-5xl sm:text-6xl">
              <AccentTitle title={title} tone="light" {...(accent ? { accent } : {})} />
            </h1>
            {children ? (
              <div className="mt-6 max-w-xl text-lg font-light text-on-teal-soft">{children}</div>
            ) : null}
          </div>
          {image ? (
            <img
              src={image}
              alt={imageAlt}
              width={900}
              height={700}
              fetchPriority="high"
              className="hidden h-full max-h-[26rem] min-h-72 w-full object-cover lg:block"
            />
          ) : null}
        </div>
      </section>
      <TealFade edge="below" />
    </>
  );
}
