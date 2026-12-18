"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { majorEvents, type LabEvent } from "@/data/ecosystem";
import { useI18n } from "@/lib/i18n";

const eventIcons: Record<LabEvent["id"], ReactNode> = {
  iwd: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-6">
      <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8-4.3-4.1 5.9-.9L12 3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "ai-dev": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-6">
      <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "fit-ai": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-6">
      <rect x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 9h6v6H9zM9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "google-io": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-6">
      <path d="M5 6v12M9.5 18l4-12" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17.5" cy="12" r="3.5" />
    </svg>
  ),
  devfest: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-6">
      <path d="M4 7.5L9.5 12 4 16.5M20 7.5L14.5 12 20 16.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
};

const contentChannels = [
  { name: "Instagram", url: "https://www.instagram.com/innovationlabug/" },
  {
    name: "YouTube",
    url: "https://www.youtube.com/channel/UC1_c36qbHQRF7TCLaMkGD_A",
  },
  { name: "Facebook", url: "https://www.facebook.com/InnovationLabUG" },
  { name: "X", url: "https://x.com/InnovationLabUG" },
  { name: "Linktree", url: "https://linktr.ee/innovationlabug" },
];

export default function MajorEvents() {
  const { t, locale } = useI18n();

  return (
    <section
      id="eventos"
      aria-labelledby="events-title"
      className="border-b border-line bg-sand"
    >
      <div className="shell section-space">
        <h2 id="events-title" className="section-title">
          {t("events.title")}
        </h2>
        <p className="intro mt-4">{t("events.communityNote")}</p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {majorEvents.map((event) => (
            <li key={event.id} className="flex min-w-0">
              <Link
                href={`/eventos/${event.id}`}
                aria-labelledby={`event-title-${event.id}`}
                className="group flex w-full flex-col overflow-hidden rounded-xl border border-line bg-surface hover:border-control"
              >
                {event.photo ? (
                  <div className="relative aspect-[16/10] border-b border-line bg-sand">
                    <Image
                      src={event.photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 1200px) 270px, (min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div aria-hidden="true" className="grid aspect-[16/10] place-items-center border-b border-line bg-paper text-navy">
                    <span className="inline-flex size-12 items-center justify-center rounded-lg border border-line bg-sand">
                      {eventIcons[event.id]}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 id={`event-title-${event.id}`} className="text-lg font-semibold leading-snug text-navy group-hover:underline group-hover:underline-offset-4">
                    {event.name[locale]}
                  </h3>
                  <p className="mt-2 mb-4 text-sm leading-relaxed text-ink">{event.description[locale]}</p>
                  <p className="mt-auto text-sm font-semibold text-accent-dark">{t("events.details")}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-line pt-8 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
          <div>
            <h3 className="text-xl font-semibold text-navy">
              {t("events.contentTitle")}
            </h3>
            <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-ink">
              {t("events.contentDescription")}
            </p>
          </div>
          <nav
            aria-label={t("events.contentChannelsLabel")}
            className="mt-4 lg:mt-0 lg:justify-self-end"
          >
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {contentChannels.map(({ name, url }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link inline-flex min-h-11 items-center"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
