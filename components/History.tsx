"use client";

import Link from "next/link";
import { labTimeline } from "@/data/ecosystem";
import { useI18n } from "@/lib/i18n";

export default function History({ standalone = false }: { standalone?: boolean }) {
  const { t, locale } = useI18n();
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="historia"
      aria-labelledby="history-title"
      className={standalone ? "flex-1 bg-paper" : "border-b border-line bg-paper"}
    >
      <div className="shell section-space">
        {standalone && (
          <Link href="/" className="text-link mb-6 inline-flex min-h-11 items-center text-sm">
            {t("projects.backHome")}
          </Link>
        )}
        <Heading id="history-title" className="section-title">
          {t("history.title")}
        </Heading>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {labTimeline.map((item) => (
            <li
              key={item.year}
              className="rounded-xl border border-line bg-surface p-5"
            >
              <p className="font-mono text-sm font-semibold text-accent-dark">
                {item.year}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {item.text[locale]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
