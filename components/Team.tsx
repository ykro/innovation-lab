"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { team } from "@/data/team";
import TeamCard from "./TeamCard";

type TeamFilter = "core" | "volunteers" | "volunteers_2026";

const coreTeam = team.filter(
  (member) => member.modality === "full_time" || member.modality === "part_time"
);
const volunteerTeam = team.filter((member) => member.modality === "volunteer");
const volunteers2026Team = team.filter(
  (member) => member.modality === "volunteer_2026"
);

export default function Team() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<TeamFilter>("core");

  const visibleMembers =
    filter === "core"
      ? coreTeam
      : filter === "volunteers"
        ? volunteerTeam
        : volunteers2026Team;

  const tabs: { id: TeamFilter; label: string; count: number }[] = [
    { id: "core", label: t("team.tabCore"), count: coreTeam.length },
    {
      id: "volunteers",
      label: t("team.tabVolunteers"),
      count: volunteerTeam.length,
    },
    {
      id: "volunteers_2026",
      label: t("team.tabVolunteers2026"),
      count: volunteers2026Team.length,
    },
  ];

  return (
    <section
      id="equipo"
      aria-labelledby="team-title"
      className="border-b border-line"
    >
      <div className="shell section-space">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <h2 id="team-title" className="section-title">
            {t("team.title")}
          </h2>
          <div
            role="tablist"
            aria-label={t("team.filterLabel")}
            className="inline-flex rounded-lg border border-line bg-sand p-1 text-xs sm:text-sm"
          >
            {tabs.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-10 whitespace-nowrap rounded-md px-2.5 py-1.5 font-medium transition-colors sm:px-3.5 ${
                    selected
                      ? "bg-surface text-navy shadow-xs"
                      : "text-muted hover:text-navy"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>
        <ul className="mt-6 grid items-start gap-x-8 lg:grid-cols-2">
          {visibleMembers.map((member) => (
            <li key={member.id} className="min-w-0 border-t border-line">
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
