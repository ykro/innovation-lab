"use client";

import Link from "next/link";
import { researchArtifacts, researchLines } from "@/data/research";
import { useI18n } from "@/lib/i18n";

export default function ResearchHighlight() {
  const { t, locale } = useI18n();
  const publishedArtifacts = researchArtifacts.filter((artifact) => artifact.href);

  return (
    <section
      id="investigacion"
      aria-labelledby="research-highlight-title"
      className="border-b border-line bg-paper"
    >
      <div className="shell section-space">
        <div className="flex flex-wrap items-end justify-between gap-x-7 gap-y-4">
          <div className="max-w-[45rem]">
            <h2 id="research-highlight-title" className="section-title">
              {t("researchHome.title")}
            </h2>
            <p className="intro mt-4">{t("researchHome.subtitle")}</p>
          </div>
          <Link href="/research" className="action action-primary">
            {t("researchHome.cta")}
          </Link>
        </div>

        <ul className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {researchLines.map((line) => (
            <li
              key={line.id}
              className="flex flex-col border-t border-line pt-5"
            >
              <h3 className="text-lg font-semibold leading-snug text-navy">
                {line.title[locale]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink">
                {line.summary[locale]}
              </p>
              <p className="mt-auto pt-4 text-sm font-medium text-muted">
                {line.status[locale]}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-line pt-5">
          <p className="text-sm font-semibold text-navy">
            {t("researchHome.artifactsLabel")}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {publishedArtifacts.map((artifact) => (
              <li key={artifact.id}>
                <a
                  href={artifact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex min-h-11 items-center"
                >
                  {artifact.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
