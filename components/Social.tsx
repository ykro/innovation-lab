"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const socialLinks = [
  { name: "githubLab", url: "https://github.com/innovationlabug" },
  { name: "Instagram", url: "https://www.instagram.com/innovationlabug/" },
  { name: "Facebook", url: "https://www.facebook.com/InnovationLabUG" },
  { name: "X", url: "https://x.com/InnovationLabUG" },
  {
    name: "YouTube",
    url: "https://www.youtube.com/channel/UC1_c36qbHQRF7TCLaMkGD_A",
  },
  { name: "Linktree", url: "https://linktr.ee/innovationlabug" },
];

export default function Social() {
  const { t } = useI18n();

  const collaborationPaths = [
    {
      id: "industry",
      title: t("social.paths.industry.title"),
      description: t("social.paths.industry.description"),
      cta: t("social.paths.industry.cta"),
      subject: t("social.paths.industry.subject"),
    },
    {
      id: "schools",
      title: t("social.paths.schools.title"),
      description: t("social.paths.schools.description"),
      cta: t("social.paths.schools.cta"),
      subject: t("social.paths.schools.subject"),
    },
    {
      id: "research",
      title: t("social.paths.research.title"),
      description: t("social.paths.research.description"),
      cta: t("social.paths.research.cta"),
      subject: t("social.paths.research.subject"),
    },
  ];

  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      className="border-b border-line bg-sand"
    >
      <div className="shell py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-x-7 gap-y-4">
          <div className="max-w-[45rem]">
            <h2 id="contact-title" className="section-title">
              {t("social.title")}
            </h2>
            <p className="intro mt-4">{t("social.description")}</p>
            <p className="mt-2 text-sm text-muted">
              {t("social.directEmail")}{" "}
              <a
                href="mailto:innovationlab@galileo.edu"
                className="text-link font-semibold text-navy"
              >
                innovationlab@galileo.edu
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="mailto:innovationlab@galileo.edu"
              className="action action-primary"
            >
              {t("social.action")}
            </a>
            <Link
              href="/#voluntariado"
              className="text-link inline-flex min-h-11 items-center text-sm"
            >
              {t("social.volunteer")}
            </Link>
          </div>
        </div>

        <ul className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {collaborationPaths.map((path) => (
            <li key={path.id} className="flex flex-col border-t border-line pt-5">
              <h3 className="text-lg font-semibold text-navy">{path.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {path.description}
              </p>
              <a
                href={`mailto:innovationlab@galileo.edu?subject=${encodeURIComponent(path.subject)}`}
                className="text-link mt-auto inline-flex min-h-11 items-center pt-2 text-sm"
              >
                {path.cta}
              </a>
            </li>
          ))}
        </ul>

        <nav
          aria-label={t("social.links")}
          className="mt-6 border-t border-line pt-2 text-sm"
        >
          <ul className="flex flex-wrap gap-x-5">
            {socialLinks.map(({ name, url }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex min-h-11 items-center"
                >
                  {name === "githubLab" ? t(`social.${name}`) : name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
