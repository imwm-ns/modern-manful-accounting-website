import { useTranslations } from "next-intl";

type Member = { name: string; role: string; bio: string };

export function TeamGrid() {
  const t = useTranslations("about");
  const team = t.raw("team") as Member[];

  return (
    <div>
      <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">
        {t("teamTitle")}
      </h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-3">
        {team.map((member) => (
          <li
            key={member.name}
            className="rounded-card border border-ink-100 bg-white p-6 text-center shadow-card"
          >
            <span
              aria-hidden
              className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-lg font-bold text-brand-800"
            >
              {member.name.trim().charAt(0)}
            </span>
            <p className="mt-4 font-semibold text-ink-900">{member.name}</p>
            <p className="text-sm text-brand-700">{member.role}</p>
            <p className="mt-2 text-sm text-ink-700">{member.bio}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
