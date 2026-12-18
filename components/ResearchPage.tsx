"use client";

import Image from "next/image";
import Link from "next/link";
import {
  researchArtifacts,
  researchCopy,
  researchLines,
  researchMembers,
} from "@/data/research";
import { useI18n } from "@/lib/i18n";

export default function ResearchPage() {
  const { locale, t } = useI18n();

  return (
    <main id="main-content" className="flex-1" tabIndex={-1}>
      <section className="border-b border-line bg-paper">
        <div className="shell section-space">
          <Link href="/" className="text-link text-sm">
            ← {t("projects.backHome")}
          </Link>

          <p className="mt-6 text-sm font-semibold text-muted">
            {researchCopy.eyebrow[locale]}
          </p>
          <h1 className="section-title mt-2">{researchCopy.title[locale]}</h1>
          <p className="intro mt-4 text-ink">
            {researchCopy.subtitle[locale]}
          </p>
          <p className="mt-3 max-w-[65ch] text-sm text-muted">
            {researchCopy.wipNote[locale]}
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell section-space">
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {researchCopy.linesHeading[locale]}
          </h2>

          <div className="mt-8 divide-y divide-line border-t border-b border-line">
            {researchLines.map((line) => (
              <article
                key={line.id}
                className="grid gap-6 py-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="text-sm font-semibold tabular-nums text-muted">
                    {line.code}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-navy">
                    {line.title[locale]}
                  </h3>
                  <p className="mt-2 inline-block bg-sand px-2.5 py-1 text-xs font-semibold text-navy">
                    {line.status[locale]}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="max-w-[65ch] text-base leading-relaxed text-ink">
                    {line.summary[locale]}
                  </p>

                  <p className="mt-4 text-sm font-semibold text-navy">
                    {researchCopy.focusLabel[locale]}
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base text-ink">
                    {line.focusAreas[locale].map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>

                  {line.links && line.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-5">
                      {line.links.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link text-sm"
                        >
                          {item.label[locale]} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell section-space">
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {researchCopy.peopleHeading[locale]}
          </h2>
          <p className="intro mt-3 text-muted">
            {researchCopy.peopleIntro[locale]}
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {researchMembers.map((member) => (
              <article
                key={member.id}
                className="flex flex-col border border-line bg-surface p-6"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    width={64}
                    height={64}
                    className="size-16 shrink-0 rounded-full border border-line object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-snug text-navy">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-muted">
                      {member.role[locale]}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs font-medium text-muted">
                  {member.affiliation[locale]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {member.focus[locale]}
                </p>

                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
                  <a href={`mailto:${member.email}`} className="text-link">
                    {member.email}
                  </a>
                  {member.orcid && (
                    <a
                      href={member.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      ORCID ↗
                    </a>
                  )}
                  {member.scholar && (
                    <a
                      href={member.scholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Google Scholar ↗
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="shell section-space">
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {researchCopy.artifactsHeading[locale]}
          </h2>

          <ul className="mt-6 divide-y divide-line border-t border-b border-line">
            {researchArtifacts.map((artifact) => (
              <li
                key={artifact.id}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:gap-6"
              >
                <div>
                  <p className="text-base font-semibold text-navy">
                    {artifact.title}
                  </p>
                  <p className="text-sm text-muted">
                    {artifact.type[locale]} · {artifact.status[locale]}
                  </p>
                </div>
                {artifact.href && (
                  <a
                    href={artifact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link shrink-0 text-sm"
                  >
                    {researchCopy.openLink[locale]} ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
